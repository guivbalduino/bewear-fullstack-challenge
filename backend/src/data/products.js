const products = [
  {
    id: "nike-tech-shacket",
    name: "Nike Tech",
    subtitle: "Jaqueta Fleece Masculina",
    price: 749,
    currency: "BRL",
    category: "outerwear",
    badge: "Featured",
    colors: [
      {
        name: "Grafite",
        colorCode: "#4a4a4a",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop"
      },
      {
        name: "Brown",
        colorCode: "#8B5A2B",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop"
      },
      {
        name: "Khaki",
        colorCode: "#C3B091",
        image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?q=80&w=800&auto=format&fit=crop"
      }
    ],
    sizes: ["P", "M", "G", "GG", "XG"],
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Eleve seu estilo casual com uma blusa que dá ao fleece confortável um visual elegante. Esta jaqueta espaçosa com botões oferece linhas limpas e modernas, sendo perfeita para usar sozinha ou em sobreposições. Nosso fleece premium, liso dos dois lados, é mais quente e macio do que nunca, mantendo a mesma leveza que você adora."
  },
  {
    id: "nike-therma-fit",
    name: "Nike Therma FIT Headed",
    subtitle: "Jaqueta Fleece Masculina",
    price: 490,
    currency: "BRL",
    category: "outerwear",
    badge: "New Release",
    colors: [
      {
        name: "Beige",
        colorCode: "#F5F5DC",
        image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=800&auto=format&fit=crop"
      },
      {
        name: "Black",
        colorCode: "#000000",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop"
      },
      {
        name: "Blue",
        colorCode: "#4F46E5",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop"
      },
      {
        name: "Brown",
        colorCode: "#8B5A2B",
        image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?q=80&w=800&auto=format&fit=crop"
      }
    ],
    sizes: ["P", "M", "G", "GG", "XG"],
    images: [
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1578681994506-b8f463449011?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Projetada para ajudar você a conquistar os elementos com estilo. Jaqueta fleece leve com detalhes técnicos, estrutura com botões e tecnologia térmica ativa de retenção de calor."
  },
  {
    id: "vanguard-technical-parka",
    name: "Vanguard Technical Parka",
    subtitle: "Casacos / Preto Essencial",
    price: 285.00,
    currency: "BRL",
    category: "outerwear",
    badge: "New Release",
    colors: [
      {
        name: "Black",
        colorCode: "#000000",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLT7uf98i51uwwTvRa0sVNWOxDKlAF387-9sJBdF0XzRPd9I3_dM15tHLpthkkA5-9laSDvFlfxcU4M0_QlSeK_O2edaA-y5iJeaBXCIbeeZ4UyUhiKPNV2wdSX1X4edEGqsWOGmBN-Nk-roMMnxjfOdB4wgxvQVUUpO6odo-vvVfN4Wl3t6H6ov3s9C9XGlulgkwnlMvs5DKIcyAn3NL9r37_W-sqH8k4d4qS1wGQQU8jnSefvaoa1kApyKjuMmar17ZjMEJYnyk"
      }
    ],
    sizes: ["P", "M", "G", "GG", "XG"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCLT7uf98i51uwwTvRa0sVNWOxDKlAF387-9sJBdF0XzRPd9I3_dM15tHLpthkkA5-9laSDvFlfxcU4M0_QlSeK_O2edaA-y5iJeaBXCIbeeZ4UyUhiKPNV2wdSX1X4edEGqsWOGmBN-Nk-roMMnxjfOdB4wgxvQVUUpO6odo-vvVfN4Wl3t6H6ov3s9C9XGlulgkwnlMvs5DKIcyAn3NL9r37_W-sqH8k4d4qS1wGQQU8jnSefvaoa1kApyKjuMmar17ZjMEJYnyk"
    ],
    description: "Uma jaqueta técnica urbana de alta moda em preto fosco, estilizada para extrema utilidade. Design de alta performance com zíperes impermeáveis, capuz arquitetônico e múltiplos bolsos."
  },
  {
    id: "architect-hoodie",
    name: "Architect Hoodie",
    subtitle: "Tops / Cinza Ardósia",
    price: 145.00,
    currency: "BRL",
    category: "tops",
    badge: null,
    colors: [
      {
        name: "Slate",
        colorCode: "#5d5f5f",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKIHYLu1L45ycl3-E2dtoKOr4wGIqRLleBr-aFrlNRQ4QzOfKiW1ZxsumldLQwrUHSvWvFoNKasg7EkoNMSWXxn7bhZU7-R30LgSOiG_ejzvO716hkvDBaeit07DWo5DlwJfDGEmR9h1ZpPmskw2_5mwn9GucRUfaZT7hUtgeOfqh2DDJDx8SmLcH3E6YNLuBhh7woDB7fSjUmWvP3464gMGUrk-ww9_nF5jbVEH2KlKmybb09h4Qe2huMQ_wsIrtsOOq5JYoFm2o"
      }
    ],
    sizes: ["P", "M", "G", "GG", "XG"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAKIHYLu1L45ycl3-E2dtoKOr4wGIqRLleBr-aFrlNRQ4QzOfKiW1ZxsumldLQwrUHSvWvFoNKasg7EkoNMSWXxn7bhZU7-R30LgSOiG_ejzvO716hkvDBaeit07DWo5DlwJfDGEmR9h1ZpPmskw2_5mwn9GucRUfaZT7hUtgeOfqh2DDJDx8SmLcH3E6YNLuBhh7woDB7fSjUmWvP3464gMGUrk-ww9_nF5jbVEH2KlKmybb09h4Qe2huMQ_wsIrtsOOq5JYoFm2o"
    ],
    description: "Um moletom minimalista oversized e pesado na cor cinza chumbo. Capuz estruturado, ombros caídos e tecido de moletom super pesado."
  },
  {
    id: "module-cargo-trouser",
    name: "Module Cargo Trouser",
    subtitle: "Calças / Preto Absoluto",
    price: 195.00,
    currency: "BRL",
    category: "bottoms",
    badge: null,
    colors: [
      {
        name: "Jet Black",
        colorCode: "#000000",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBoUeaWnklIa7ss1o9mW8MNsB6d2C41UpKmVhKEFvF6wwW6OqLFoT4rNwiLiTLbmHH4v7-BjtLuD3apElmDreXBUrK7AjfZJ4dqvUeh-Xaa_swOG371KsQX5tA9tuAO2rubJM8VC6ynQCn02KSG8O3_IIsbCSdHlaI07PEWl5CaiRM7852vZE9csyMBQHEt-WArozO8y0zSO97lFdlz9d6ahb2jn_tuEDC742yjotFf2Kb66B8Al7HHS2LbA9IzxWPKK9axKzReis"
      }
    ],
    sizes: ["P", "M", "G", "GG", "XG"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBBoUeaWnklIa7ss1o9mW8MNsB6d2C41UpKmVhKEFvF6wwW6OqLFoT4rNwiLiTLbmHH4v7-BjtLuD3apElmDreXBUrK7AjfZJ4dqvUeh-Xaa_swOG371KsQX5tA9tuAO2rubJM8VC6ynQCn02KSG8O3_IIsbCSdHlaI07PEWl5CaiRM7852vZE9csyMBQHEt-WArozO8y0zSO97lFdlz9d6ahb2jn_tuEDC742yjotFf2Kb66B8Al7HHS2LbA9IzxWPKK9axKzReis"
    ],
    description: "Calça cargo técnica premium em preto obsidiana, com bolsos assimétricos e detalhes em fita de nylon."
  },
  {
    id: "brutalist-graphic-tee",
    name: "Brutalist Graphic Tee",
    subtitle: "Tops / Branco Óptico",
    price: 75.00,
    currency: "BRL",
    category: "tops",
    badge: null,
    colors: [
      {
        name: "Optic White",
        colorCode: "#ffffff",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWdSFiavVaCKihWHzR-3A8pD0U1v7YYluCz5S7iu9ly0Jq9Bc6peXJHaLFcyfygOctW2rn_ktVufonZpS74FG3Gltdgeiug_5tkwVej7C48Oc5Np3rxiKg8ou2Qe3OMiW0iA0DrhTCMH6qK7fTEucfwx2FtR3XxZX4L5w_aiCmCQ7KeHc6HxIiwXuaJn94SOTAnyLZNNSiEqQ9dFX0W3QnrhoEa0u4zXgwTKVBg_QbqlrifDr3RDQb8JOODJaz9yrUtVShaLkVYIk"
      }
    ],
    sizes: ["P", "M", "G", "GG", "XG"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAWdSFiavVaCKihWHzR-3A8pD0U1v7YYluCz5S7iu9ly0Jq9Bc6peXJHaLFcyfygOctW2rn_ktVufonZpS74FG3Gltdgeiug_5tkwVej7C48Oc5Np3rxiKg8ou2Qe3OMiW0iA0DrhTCMH6qK7fTEucfwx2FtR3XxZX4L5w_aiCmCQ7KeHc6HxIiwXuaJn94SOTAnyLZNNSiEqQ9dFX0W3QnrhoEa0u4zXgwTKVBg_QbqlrifDr3RDQb8JOODJaz9yrUtVShaLkVYIk"
    ],
    description: "Camiseta branca de algodão pesado com tipografia preta brutalista e marcante. Modelagem ampla e relaxada, gola canelada grossa e silhueta com ombros caídos."
  },
  {
    id: "tactical-utility-bag",
    name: "Tactical Utility Bag",
    subtitle: "Acessórios / Preto Fosco",
    price: 120.00,
    currency: "BRL",
    category: "accessories",
    badge: "Limited",
    colors: [
      {
        name: "Matte Black",
        colorCode: "#000000",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5HfIrPjhMYbWbtQzzrJNdNxNaebP5OhT6g9qoMDlhfHGGCYaAxdiQ7CLj0cxCVzNKYxGmbDUh6EzvP5kUKJqhfWc-KMIgsgn6T2N5UOLMEqemEjb6xMgkZPYXgMSuA8HrxTeR7z0UdXOT8w4Ag0BmXk7XFQFrKzGA0W8CokyStSaTYA9ThkF1QkSINKLp076AneERWRu7bumZs2jYIb4gToFeK06pm0uYZxk9nwofSXfFpf34VV0n2Dld55W2tEXuwjSNDABMdVs"
      }
    ],
    sizes: ["One Size"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD5HfIrPjhMYbWbtQzzrJNdNxNaebP5OhT6g9qoMDlhfHGGCYaAxdiQ7CLj0cxCVzNKYxGmbDUh6EzvP5kUKJqhfWc-KMIgsgn6T2N5UOLMEqemEjb6xMgkZPYXgMSuA8HrxTeR7z0UdXOT8w4Ag0BmXk7XFQFrKzGA0W8CokyStSaTYA9ThkF1QkSINKLp076AneERWRu7bumZs2jYIb4gToFeK06pm0uYZxk9nwofSXfFpf34VV0n2Dld55W2tEXuwjSNDABMdVs"
    ],
    description: "Bolsa transversal minimalista de nylon preto com ferragens de metal tático. Altamente durável, resistente à água, alça ajustável, múltiplos compartimentos internos."
  },
  {
    id: "shield-utility-vest",
    name: "Shield Utility Vest",
    subtitle: "Casacos / Furtivo",
    price: 210.00,
    currency: "BRL",
    category: "outerwear",
    badge: null,
    colors: [
      {
        name: "Stealth",
        colorCode: "#2a2a2a",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdml8t1KZpJHdt3zgsJSGmXtMY_23N4RIb4nehnc7m83Mn6AzZCgX95eBNLXxj_emRoXqvZrRhL_jZz35UCQST58SJiP_HnnhCOiSJJOLbloiFUtBTEW_4nT_QW1WUnnzVNjX2ZaXt_vKCaPo-SazcKNCfVFW_xp85uvcKFkrgYD6Fev1sof61ruYI0ueN5QSj9q1J1up-aNuzXRQrigJDHrtK3nleK9848tla-gqvIQ-mUWm38OEZ-OUHfuiVwcSU4L3zY-Qjzuc"
      }
    ],
    sizes: ["P", "M", "G", "GG", "XG"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDdml8t1KZpJHdt3zgsJSGmXtMY_23N4RIb4nehnc7m83Mn6AzZCgX95eBNLXxj_emRoXqvZrRhL_jZz35UCQST58SJiP_HnnhCOiSJJOLbloiFUtBTEW_4nT_QW1WUnnzVNjX2ZaXt_vKCaPo-SazcKNCfVFW_xp85uvcKFkrgYD6Fev1sof61ruYI0ueN5QSj9q1J1up-aNuzXRQrigJDHrtK3nleK9848tla-gqvIQ-mUWm38OEZ-OUHfuiVwcSU4L3zY-Qjzuc"
    ],
    description: "Um colete utilitário tático em nylon obsidiana reforçado. Design modular, argolas em D, alças de fita e múltiplos compartimentos com zíper."
  }
];

module.exports = products;
