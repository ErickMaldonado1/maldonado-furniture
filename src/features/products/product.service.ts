import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { uploadImage } from "@/lib/cloudinary";
import { slugify } from "@/utils/slug_url";
import { extractModelCode } from "@/utils/product-name";
import type {
  ProductFilters,
  ProductCreateInput,
  ProductUpdateInput,
  VariantInput,
  VariantUpdateInput,
  ImageInput,
} from "@/types/product-service";

export const ProductService = {
  async getAll(filters: ProductFilters = {}) {
    const andConditions: Prisma.ProductWhereInput[] = [{ isActive: true }];

    if (filters.allowedCategories && filters.allowedCategories.length > 0) {
      andConditions.push({
        OR: filters.allowedCategories.map((cat) => ({
          category: { equals: cat, mode: "insensitive" },
        })),
      });
    }

    if (filters.categories && filters.categories.length > 0) {
      andConditions.push({
        OR: filters.categories.map((cat) => ({
          category: { equals: cat, mode: "insensitive" },
        })),
      });
    } else if (filters.category) {
      andConditions.push({
        category: { equals: filters.category, mode: "insensitive" },
      });
    }

    if (filters.subcategories && filters.subcategories.length > 0) {
      andConditions.push({
        OR: filters.subcategories.map((sub) => ({
          subcategory: { equals: sub, mode: "insensitive" },
        })),
      });
    } else if (filters.subcategory) {
      andConditions.push({
        subcategory: { equals: filters.subcategory, mode: "insensitive" },
      });
    }

    if (filters.isFeatured !== undefined) {
      andConditions.push({ isFlashDeal: filters.isFeatured });
    }

    if (filters.colors && filters.colors.length > 0) {
      andConditions.push({
        OR: [
          { colors: { hasSome: filters.colors } },
          {
            variants: {
              some: {
                OR: filters.colors.map((c) => ({
                  color: { equals: c, mode: "insensitive" },
                })),
              },
            },
          },
        ],
      });
    }

    if (filters.styles && filters.styles.length > 0) {
      andConditions.push({ styles: { hasSome: filters.styles } });
    }

    if (filters.materials && filters.materials.length > 0) {
      andConditions.push({ materials: { hasSome: filters.materials } });
    }

    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      andConditions.push({
        price: {
          gte: filters.minPrice,
          lte: filters.maxPrice,
        },
      });
    }

    if (filters.search && filters.search.trim()) {
      const term = filters.search.trim();
      andConditions.push({
        OR: [
          { name: { contains: term, mode: "insensitive" } },
          { description: { contains: term, mode: "insensitive" } },
          { sku: { contains: term, mode: "insensitive" } },
          { subcategory: { contains: term, mode: "insensitive" } },
        ],
      });
    }

    const orderBy: Prisma.ProductOrderByWithRelationInput =
      filters.sortBy === "price_asc"
        ? { price: "asc" }
        : filters.sortBy === "price_desc"
          ? { price: "desc" }
          : { createdAt: "desc" };

    return await prisma.product.findMany({
      where: { AND: andConditions },
      take: filters.limit || undefined,
      include: {
        images: true,
        variants: { include: { dimensions: true } },
      },
      orderBy,
    });
  },

  async getFlashSaleProducts(limit = 8) {
    return await prisma.product.findMany({
      where: {
        isActive: true,
        discount: { gte: 10 },
      },
      take: limit,
      include: {
        images: true,
        variants: { include: { dimensions: true } },
      },
      orderBy: { discount: "desc" },
    });
  },

  async getById(id: string) {
    return await prisma.product.findUnique({
      where: { id },
      include: {
        variants: { include: { dimensions: true } },
        images: true,
      },
    });
  },

  async getBySlug(slug: string) {
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        images: true,
        variants: { include: { dimensions: true } },
      },
    });

    if (product) return product;

    // Lightweight fallback scan on id+name only when slug wasn't persisted yet
    const candidates = await prisma.product.findMany({
      where: { isActive: true },
      select: { id: true, name: true },
    });
    const matched = candidates.find((p) => slugify(p.name) === slug);
    if (!matched) return null;

    return await this.getById(matched.id);
  },

  async create(data: ProductCreateInput) {
    return await prisma.product.create({
      data: {
        name: data.name,
        slug: slugify(data.name),
        sku: data.sku,
        description: data.description,
        price: data.price,
        discount: data.discount,
        category: data.category ? slugify(data.category) : data.category,
        subcategory: data.subcategory
          ? slugify(data.subcategory)
          : data.subcategory,
        isFlashDeal: data.isFlashDeal,
        isActive: data.isActive ?? true,
        colors: data.colors || [],
        styles: data.styles || [],
        materials: data.materials || [],

        variants: data.variants
          ? {
              create: data.variants.map((v: VariantInput) => ({
                name: v.name,
                sku: v.sku,
                thickness: v.thickness,
                color: v.color || null,
                material: v.material || null,
                dimensions: v.dimensions ? { create: v.dimensions } : undefined,
              })),
            }
          : undefined,

        images: data.images
          ? {
              create: data.images.map((img: ImageInput) => ({
                url: img.url,
                publicId: img.publicId,
                color: img.color || null,
                variantId: img.variantId || null,
              })),
            }
          : undefined,
      },
      include: {
        variants: { include: { dimensions: true } },
        images: true,
      },
    });
  },

  async deactivateProduct(id: string) {
    return await prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
  },

  async updateProduct(id: string, data: ProductUpdateInput) {
    return await prisma.product.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        discount: data.discount,
        category: data.category ? slugify(data.category) : data.category,
        subcategory: data.subcategory
          ? slugify(data.subcategory)
          : data.subcategory,
        colors: data.colors,
        styles: data.styles,
        materials: data.materials,
        isActive: data.isActive,
        isFlashDeal: data.isFlashDeal,
      },
    });
  },

  async getVariantById(variantId: string) {
    return await prisma.productVariant.findUnique({
      where: { id: variantId },
      include: { dimensions: true },
    });
  },

  async updateVariant(variantId: string, data: VariantUpdateInput) {
    return await prisma.productVariant.update({
      where: { id: variantId },
      data: {
        name: data.name,
        sku: data.sku,
        thickness: data.thickness,
        dimensions: data.dimensions
          ? {
              upsert: {
                update: {
                  width: data.dimensions.width,
                  height: data.dimensions.height,
                  depth: data.dimensions.depth,
                },

                create: {
                  width: data.dimensions.width,
                  height: data.dimensions.height,
                  depth: data.dimensions.depth,
                },
              },
            }
          : undefined,
      },
      include: { dimensions: true },
    });
  },

  async deleteVariant(variantId: string) {
    await prisma.variantDimensions.deleteMany({ where: { variantId } });
    return await prisma.productVariant.delete({ where: { id: variantId } });
  },

  async uploadOnly(file: string, folder: string) {
    const res = await uploadImage(file, folder);
    return { url: res.url, publicId: res.publicId };
  },

  async getByCategory(categoryName: string, limit = 40) {
    const totalCount = await prisma.product.count({
      where: {
        isActive: true,
        category: {
          contains: categoryName,
          mode: "insensitive",
        },
      },
    });

    const skip = Math.max(
      0,
      Math.floor(Math.random() * Math.max(0, totalCount - limit)),
    );

    return await prisma.product.findMany({
      where: {
        isActive: true,
        category: {
          contains: categoryName,
          mode: "insensitive",
        },
      },
      take: limit,
      skip: skip,
      include: {
        images: true,
        variants: {
          include: { dimensions: true },
        },
      },
    });
  },

  async getRandomProducts(limit = 40) {
    const totalCount = await prisma.product.count({
      where: { isActive: true },
    });
    const skip = Math.max(0, Math.floor(Math.random() * (totalCount - limit)));

    return await prisma.product.findMany({
      where: { isActive: true },
      take: limit,
      skip: skip,
      include: {
        images: true,
        variants: {
          include: { dimensions: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  },

  async getSubcategories(limit = 4) {
    const products = await prisma.product.findMany({
      where: { isActive: true, subcategory: { not: null } },
      select: { subcategory: true, category: true, images: { take: 1 } },
    });

    const uniqueSubcategories = Array.from(
      new Map(products.map((p) => [p.subcategory, p])).values(),
    );
    return uniqueSubcategories.sort(() => 0.5 - Math.random()).slice(0, limit);
  },

  async getSiblingProducts(
    productName: string,
    subcategory: string | null,
    productId: string,
    productSku?: string | null,
    productSlug?: string | null,
  ) {
    if (!subcategory) return [];

    const cleanName = productName.trim();
    const modelCode =
      extractModelCode(cleanName) ||
      extractModelCode(productSku) ||
      extractModelCode(productSlug);

    if (modelCode) {
      const siblings = await prisma.product.findMany({
        where: {
          isActive: true,
          id: { not: productId },
          subcategory: { equals: subcategory, mode: "insensitive" },
          OR: [
            { name: { contains: modelCode, mode: "insensitive" } },
            { sku: { contains: modelCode, mode: "insensitive" } },
            { slug: { contains: modelCode, mode: "insensitive" } },
          ],
        },
        include: { images: { take: 1 } },
        orderBy: { name: "asc" },
      });
      if (siblings.length > 0) return siblings;
    }

    const dashIndex = cleanName.lastIndexOf(" - ");
    const baseModel =
      dashIndex !== -1 ? cleanName.substring(0, dashIndex).trim() : null;

    if (!baseModel) return [];

    return await prisma.product.findMany({
      where: {
        isActive: true,
        id: { not: productId },
        subcategory: { equals: subcategory, mode: "insensitive" },
        name: { contains: baseModel, mode: "insensitive" },
      },
      include: { images: { take: 1 } },
      orderBy: { name: "asc" },
    });
  },

  async getBestSellers(limit = 8) {
    const prioritized = await prisma.product.findMany({
      where: {
        isActive: true,
        OR: [
          { subcategory: { contains: "escritorio", mode: "insensitive" } },
          { subcategory: { contains: "cama", mode: "insensitive" } },
          { subcategory: { contains: "tv", mode: "insensitive" } },
          { subcategory: { contains: "closet", mode: "insensitive" } },
          { subcategory: { contains: "comoda", mode: "insensitive" } },
        ],
      },
      take: limit,
      include: {
        images: true,
        variants: { include: { dimensions: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    if (prioritized.length >= limit) {
      return prioritized;
    }

    const fallback = await prisma.product.findMany({
      where: {
        isActive: true,
        id: { notIn: prioritized.map((p) => p.id) },
      },
      take: limit - prioritized.length,
      include: {
        images: true,
        variants: { include: { dimensions: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return [...prioritized, ...fallback];
  },

  async getSmallSpaceSolutions(limit = 8) {
    const compactItems = await prisma.product.findMany({
      where: {
        isActive: true,
        OR: [
          { subcategory: { contains: "velador", mode: "insensitive" } },
          { subcategory: { contains: "recibidor", mode: "insensitive" } },
          { subcategory: { contains: "librero", mode: "insensitive" } },
          { subcategory: { contains: "archivador", mode: "insensitive" } },
          { name: { contains: "repisa", mode: "insensitive" } },
          { name: { contains: "modular", mode: "insensitive" } },
          {
            variants: {
              some: {
                dimensions: {
                  width: { lte: 120 },
                },
              },
            },
          },
        ],
      },
      take: limit,
      include: {
        images: true,
        variants: { include: { dimensions: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    if (compactItems.length >= limit) {
      return compactItems;
    }

    const fallback = await prisma.product.findMany({
      where: {
        isActive: true,
        id: { notIn: compactItems.map((p) => p.id) },
      },
      take: limit - compactItems.length,
      include: {
        images: true,
        variants: { include: { dimensions: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return [...compactItems, ...fallback];
  },
};

