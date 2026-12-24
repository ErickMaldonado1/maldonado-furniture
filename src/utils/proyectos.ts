export interface Proyecto {
  id: number;
  title: string;
  category: "Cocina" | "Dormitorio" | "Sala" | "Oficina";
  mainImg: string;
  gallery: string[];
}

export const categorias = [
  "Todos",
  "Cocina",
  "Dormitorio",
  "Sala",
  "Oficina",
] as const;

export const proyectos: Proyecto[] = [
  {
    id: 1,
    title: "Cocina High Gloss Blanco",
    category: "Cocina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899061/cocina-13_o7lfle.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899067/cocina-12_xznbzg.webp",
    ],
  },
  {
    id: 2,
    title: "Cocina Gris y Blanco",
    category: "Cocina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1795369965/hq7ragzo6hms89prbc1p_yqljti.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1795369966/ag5pgrxtsqosqqw8vh4f_ferzfp.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1795369966/sp9ska0hepzikfh1mia6_ligfvh.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1795369966/eu7oqnfvwc86o0at4met_ykkaqf.webp",
    ],
  },
  {
    id: 3,
    title: "Cocina High Gloss Negro",
    category: "Cocina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899212/cocina-2_qx9ukx.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899215/cocina-2a_aniwk7.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899211/cocina-1_f70jox.webp",
    ],
  },
  {
    id: 4,
    title: "Cocina Alaska RH",
    category: "Cocina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899366/cocina7a_og5set.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899365/cocina-7_h2vkxi.webp",
    ],
  },
  {
    id: 5,
    title: "Cocina modular Blanco",
    category: "Cocina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899437/cocina-6_nx4cx7.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899436/cocina-5_xrzzqt.webp",
    ],
  },
  {
    id: 6,
    title: "Mobiliario Cocina Nacar y Alaska",
    category: "Cocina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899500/cocina-4_ewzxo3.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899503/cocina-4a_prwpcb.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899504/cocina-9_ctguia.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899500/cocina-3_fqulao.webp",
    ],
  },
  {
    id: 7,
    title: "Cocina Minimalista Ceniza",
    category: "Cocina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769898876/cocina-10_lkkqrb.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769898883/cocina-11_mmdftw.webp",
    ],
  },
  {
    id: 8,
    title: "Cocina Gales Poro",
    category: "Cocina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1795370159/qj7wnoxfvuv8vthbeayw_rgz5ia.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1795370159/hipd84gdjut9iz7hwh9c_iuhblh.webp",
    ],
  },
  {
    id: 9,
    title: "Muebles de Baño a medida",
    category: "Cocina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899696/mueble-ba%C3%B1o-1_tscub3.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899694/mueble-ba%C3%B1o_ynmcfr.webp",
    ],
  },
  {
    id: 10,
    title: "Muebles de Baño",
    category: "Cocina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534706/17_fh8cts.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534702/17-B_oh9wnc.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534700/17-A_gx12ys.webp",
    ],
  },

  {
    id: 11,
    title: "Cama lineal Manzano y Wengue",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899825/cama-lineal-1_f1zutq.webp",
    gallery: [],
  },
  {
    id: 12,
    title: "Cama lineal Alaska y Wengue",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899885/cama-lineal-2_lf1qib.webp",
    gallery: [],
  },
  {
    id: 13,
    title: "Cama lineal Coñac y Blanco",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1795371516/ka0sniljdr1ls2xryjqi_spwwin.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1795371517/y0guyepecczrgi3d07dt_p8jspl.webp",
    ],
  },
  {
    id: 14,
    title: "Cama lineal Moderna",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534265/10_hd9t9s.webp",
    gallery: [],
  },
  {
    id: 15,
    title: "Velador en madera",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534435/14_tyacxy.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534436/14-A_xexzhx.webp",
    ],
  },
  {
    id: 16,
    title: "Velador en melamina",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534441/8A_adzmp6.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534439/8_sqog1x.webp",
    ],
  },
  {
    id: 17,
    title: "Velador blanco",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534461/16_eqhojh.webp",
    gallery: [],
  },
  {
    id: 18,
    title: "Cama lacada con diseño",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534202/9A_wih5nm.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534201/9_dqde8u.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534198/9B_k3opyv.webp",
    ],
  },
  {
    id: 19,
    title: "Walking Closet a medida",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899947/closet-4_i77msn.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899950/closet-5a_kxsvzo.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899949/closet-5_jye7fg.webp",
    ],
  },
  {
    id: 20,
    title: "Closet corredizo",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771533667/1_k1axnq.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771533671/2_mxowug.webp",
    ],
  },
  {
    id: 21,
    title: "Closet a medida",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771533741/3_dn4fom.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771533744/3A_qa8bnf.webp",
    ],
  },
  {
    id: 22,
    title: "Closet color Luna",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771533847/4_ffyuc7.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771533844/4B_bxeavd.webp",
    ],
  },
  {
    id: 23,
    title: "Closet Roble Natural",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771533965/6C_d7lbic.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771533963/6_jxvrwr.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771533969/6E_cnjte0.webp",
    ],
  },
  {
    id: 24,
    title: "Closet Carvalo",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900116/closet-6a_mvpwxv.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900101/closet-6_rics1f.webp",
    ],
  },
  {
    id: 25,
    title: "Closet estilo Moderno y Metálico",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900255/closet-9_lnrjyc.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900250/closet-8a_ouuecx.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900252/closet-8_ih3hij.webp",
    ],
  },
  {
    id: 26,
    title: "Closet modular Sahara",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900326/closet-7a_q8iguk.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900323/closet-7_t2jvjo.webp",
    ],
  },
  {
    id: 27,
    title: "Closet con puertas espejo",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1788455745/closet-blanco_eklkdy.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1788455745/closet-blanco-2_qynhwl.webp",
    ],
  },
  {
    id: 28,
    title: "Closet modular Coñac",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900398/closet-1_b2pnpw.webp",
    gallery: [],
  },
  {
    id: 29,
    title: "Litera a medida",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900439/litera_faqq52.webp",
    gallery: [],
  },
  {
    id: 30,
    title: "Cómoda en High Gloss",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1795371903/qozpdclsvctmxxf8jcdn_tdzabp.webp",
    gallery: [],
  },
  {
    id: 31,
    title: "Mueble tipo coqueta con espejo",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1795371750/mtf1v2ycsfmnukklmivd_gpfcoe.webp",
    gallery: [],
  },
  {
    id: 32,
    title: "Cómoda a medida",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534888/7_zbcyqd.webp",
    gallery: [],
  },
  {
    id: 33,
    title: "Cómoda personalizada",
    category: "Dormitorio",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1795371516/uv6yihrpsjurxuerkril_fsgc4d.webp",
    gallery: [],
  },

  {
    id: 34,
    title: "Mueble de TV - Panel Blanco",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900575/mueble-tv-3_aq9bzu.webp",
    gallery: [],
  },
  {
    id: 35,
    title: "Mueble de TV grande",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900567/mueble-tv-2_jzkve5.webp",
    gallery: [],
  },
  {
    id: 36,
    title: "Mueble de TV personalizado",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771535008/15_qple6l.webp",
    gallery: [],
  },
  {
    id: 37,
    title: "Mueble de TV lacado Panel",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1795372596/fzept0k2igxywluixgqb_h2dfol.webp",
    gallery: [],
  },
  {
    id: 38,
    title: "Mueble de TV Wengue y Blanco",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1795372281/xq2dc8r1qz9aapmiviuz_ljpch6.webp",
    gallery: [],
  },
  {
    id: 39,
    title: "Centro de entretenimiento blanco",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1788456554/muebletv_gxnibi.webp",
    gallery: [],
  },
  {
    id: 40,
    title: "Mueble de TV Manzano con luz LED",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900631/mueble-tv-1_zumg0q.webp",
    gallery: [],
  },
  {
    id: 41,
    title: "Panel de TV Rovere y Wengué",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900624/sala-1_nlzj95.webp",
    gallery: [],
  },
  {
    id: 42,
    title: "Mueble de TV panel Gales Poro",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900627/mueble-tv-4_zfzjon.webp",
    gallery: [],
  },
  {
    id: 43,
    title: "Mueble recibidor",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1788457135/recibidor_erppgb.webp",
    gallery: [],
  },
  {
    id: 44,
    title: "Recibidor de madera sólida pino",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1788457365/gw9oikp9ycyxmpkt6wdj_ymaiv0.webp",
    gallery: [],
  },
  {
    id: 45,
    title: "Mueble decorativo",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900775/bar_asgeqw.webp",
    gallery: [],
  },
  {
    id: 46,
    title: "Repisas flotantes tipo bar",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900834/repisa_yu5ywx.webp",
    gallery: [],
  },
  {
    id: 47,
    title: "Bancos madera Seike",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771534993/13_fd9odi.webp",
    gallery: [],
  },
  {
    id: 48,
    title: "Estante a medida",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069829/lbv8rks0unl8qzxtnosz_yfpsdc.webp",
    gallery: [],
  },
  {
    id: 49,
    title: "Mueble de grada personalizado",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069845/oatwrsj1av2ep1ydtxvq_yuex5m.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069844/nh8d5lqtfdsywu0kdi19_nh1xe6.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069841/mlfiq6li753ezivz4ngy_teqlhe.webp",
    ],
  },
  {
    id: 50,
    title: "Mesas de centro",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069837/mesa-centro_lessan.webp",
    gallery: [],
  },
  {
    id: 51,
    title: "Mueble tipo bar",
    category: "Sala",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069846/uylkdy2i1f0ju1yp8tua_p14h8e.webp",
    gallery: [],
  },

  {
    id: 52,
    title: "Mueble para exhibición Paneles LED",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069849/n6lu891eqlbrpf3370j6_jxzci9.webp",
    gallery: [],
  },
  {
    id: 53,
    title: "Muebles modulares de exhibición",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069842/wu7lubhqqedywykfhvfp_ync4uo.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069839/aeimvmyhlnnvumgav43e_wolg1x.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069838/uggpoicddfw41qzk3dys_wiwehh.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069835/iyf3x8da8kghuofswbll_uw02qf.webp",
    ],
  },
  {
    id: 54,
    title: "Mueble escritorio con modular alto",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069834/escritorio_c5r3k2.webp",
    gallery: [],
  },
  {
    id: 55,
    title: "Muebles modulares de estudio en Madera",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069833/escritorio_1_vyuhcd.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069833/escritorio1a_afm0wg.webp",
    ],
  },
  {
    id: 56,
    title: "Librero modular en melamina blanco",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069831/aje9vh5jbly8vueqam0y_wfhwav.webp",
    gallery: [],
  },
  {
    id: 57,
    title: "Muebles modulares de estudio",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069828/irpu1t1ctjzhbtxtkrlr_nqqyck.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069848/wj6qki6pplc9xj13kwug_l7jc1x.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069850/x407p7qcp3tkm89zatil_fzewlf.webp",
    ],
  },
  {
    id: 58,
    title: "Mueble modular alto color Rovere y Blanco",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069828/taix0k1zmudfglkomzmk_zbxuu0.webp",
    gallery: [],
  },
  {
    id: 59,
    title: "Escritorio flotante",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069693/desk_ndvfcw.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069694/desk1_iu17sz.webp",
    ],
  },
  {
    id: 60,
    title: "Estante modular a medida",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069843/hm2tbozyp89xhs3bq7or_huielx.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069842/mwb7mhjeqobknrkv5r8t_aeyh4q.webp",
    ],
  },
  {
    id: 61,
    title: "Escritorio Blanco combinado",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069840/desk_one_sbjpij.webp",
    gallery: [],
  },
  {
    id: 62,
    title: "Escritorio en L a medida",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069839/escritortio1_wkvgae.webp",
    gallery: [],
  },
  {
    id: 63,
    title: "Escritorio de oficina gerencial",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069693/desk0_khlmww.webp",
    gallery: [],
  },
  {
    id: 64,
    title: "Libreros modulares",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069749/dnjqbqsp3duubrlcywsj_sqtbzt.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1798069831/zbwunk4feikct9hbouv3_jjj3td.webp",
    ],
  },
  {
    id: 65,
    title: "Escritorio Corporativo",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900873/oficina-1_fokkrg.webp",
    gallery: [],
  },
  {
    id: 66,
    title: "Escritorio Lino",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771536209/ttamzsiwatzc4b6gn4na_gqd9ou.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771536209/vguonaczrlvire0a72x5_xr8uff.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771536208/fzmvtrxojvuxfkn3eqrw_n12yvj.webp",
    ],
  },
  {
    id: 67,
    title: "Estación de trabajo Roble Natural",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1788456283/desk1_ka40la.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771536209/vguonaczrlvire0a72x5_xr8uff.webp",
    ],
  },
  {
    id: 68,
    title: "Escritorio a medida",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771535121/11-A_mlo5k3.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771535152/11_lnuwbz.webp",
    ],
  },
  {
    id: 69,
    title: "Escritorio personalizado",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771535607/saavqpcbqikbsh1wclcf_fz4a1j.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771535607/a7ieraltmnyegpe6zozy_xfs5pi.webp",
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1771535606/airmilplraoufvxx3fyi_vj7wrm.webp",
    ],
  },
  {
    id: 70,
    title: "Escritorio blanco y negro",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1771535607/hkk6n4cpkcc5daor6ku6_sgtc1d.webp",
    gallery: [],
  },
  {
    id: 71,
    title: "Archivador push con ruedas",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1788456827/archivador_ofhggq.webp",
    gallery: [],
  },
  {
    id: 72,
    title: "Librero personalizado",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1788456827/librero_tdosig.webp",
    gallery: [],
  },
  {
    id: 73,
    title: "Muebles de exhibición con luz LED",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1788457604/zmv5g4ghcclnimq3wsxr_rsgelg.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1788457602/t1dvnjmuvbcofukp6tb6_m52qs8.webp",
    ],
  },
  {
    id: 74,
    title: "Muebles de Local Comercial",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900864/muebles-local_n5gayy.webp",
    gallery: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900867/muebles-local-1_wgto03.webp",
    ],
  },
  {
    id: 75,
    title: "Decorativo de Pared modular con luces",
    category: "Oficina",
    mainImg: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769900982/mueble-pared_fqqf7d.webp",
    gallery: [],
  },
];
