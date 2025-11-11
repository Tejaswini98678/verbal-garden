// Authentication State
let isAuthenticated = false;
let currentUser = null;

// Complete Plant data with all 15 plants and reference links
const plantsData = [
    {
        id: 1,
        name: "Ginger",
        scientificName: "Zingiber officinale",
        category: "ayurveda",
        region: "himalayan",
        image: "https://static.vecteezy.com/system/resources/thumbnails/026/649/056/small/ai-generated-ai-generative-ginger-root-vegetable-organic-eco-food-nutrition-culinary-spicy-healthy-fresh-herb-graphic-art-photo.jpg",
        description: "A flowering plant whose rhizome is widely used as a spice and traditional medicine, particularly valued for its digestive and anti-nausea properties.",
        uses: ["Nausea and motion sickness", "Digestive disorders", "Cold and flu symptoms"],
        referenceLinks: [
            { title: "NCBI - Ginger: A Functional Food", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3665023/" },
            { title: "WebMD - Ginger Health Benefits", url: "https://www.webmd.com/vitamins/ai/ingredientmono-961/ginger" }
        ],
        tourCategories: ["digestive"],
        detailedInfo: {
            cultivation: "Grows best in warm, humid conditions with well-drained soil. Prefers partial shade and consistent moisture.",
            preparation: "Fresh ginger can be used in teas, dried and powdered, or used as extract. Common preparations include fresh and dried.",
            precautions: "May interact with blood thinners. Consult healthcare provider if taking medications.",
            keyProperties: ["Anti-nausea", "Anti-inflammatory", "Digestive stimulant", "Circulatory stimulant"],
            partsUsed: "Rhizome (fresh and dried)"
        }
    },
    {
        id: 2,
        name: "Holy Basil (Tulsi)",
        scientificName: "Ocimum tenuiflorum",
        category: "ayurveda",
        region: "plains",
        image: "https://png.pngtree.com/thumb_back/fh260/background/20240416/pngtree-medicinal-basil-or-green-organic-tulsi-leaves-plant-image_15658346.jpg",
        description: "A sacred aromatic plant in Hindu tradition, revered for its spiritual significance and powerful adaptogenic properties.",
        uses: ["Respiratory disorders", "Stress and anxiety relief", "Immune support"],
        referenceLinks: [
            { title: "Journal of Ayurveda - Tulsi Research", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4296439/" },
            { title: "ScienceDirect - Holy Basil Benefits", url: "https://www.sciencedirect.com/topics/neuroscience/ocimum-tenuiflorum" }
        ],
        tourCategories: ["stress", "immunity"],
        detailedInfo: {
            cultivation: "Easy to grow in warm climates, requires minimal water and care.",
            preparation: "Leaves can be chewed fresh, made into tea, or used as powder.",
            precautions: "Generally safe, but pregnant women should consult healthcare provider.",
            keyProperties: ["Adaptogenic", "Hepatoprotective", "Immunomodulatory", "Antimicrobial"],
            partsUsed: "Leaves and seeds"
        }
    },
    {
        id: 3,
        name: "Ashwagandha",
        scientificName: "Withania somnifera",
        category: "ayurveda",
        region: "western-ghats",
        image: "https://t4.ftcdn.net/jpg/05/73/91/79/360_F_573917960_zXjpBnUlwBfMjLz6tVjC9Zucfb2cCEm0.jpg",
        description: "A powerful adaptogenic herb known as 'Indian Winter Cherry' that helps the body manage stress and promotes overall vitality.",
        uses: ["Stress and anxiety management", "Energy and stamina enhancement", "Sleep support"],
        referenceLinks: [
            { title: "NCBI - Ashwagandha Review", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3252722/" },
            { title: "Healthline - Ashwagandha Benefits", url: "https://www.healthline.com/nutrition/12-proven-ashwagandha-benefits" }
        ],
        tourCategories: ["stress"],
        detailedInfo: {
            cultivation: "Grows in dry regions, requires well-drained soil and full sunlight.",
            preparation: "Root powder is most common, also available as capsules and extracts.",
            precautions: "May interact with medications for diabetes, blood pressure, and thyroid.",
            keyProperties: ["Adaptogenic", "Anxiolytic", "Anti-inflammatory", "Immunomodulatory"],
            partsUsed: "Root"
        }
    },
    {
        id: 4,
        name: "Turmeric",
        scientificName: "Curcuma longa",
        category: "ayurveda",
        region: "western-ghats",
        image: "https://static.toiimg.com/thumb/msid-117176659,width-1280,height-720,resizemode-4/117176659.jpg",
        description: "A flowering plant whose rhizome is widely used as a spice and traditional medicine. Known for its golden color and anti-inflammatory properties.",
        uses: ["Anti-inflammatory action", "Antioxidant properties", "Digestive disorders", "Wound healing"],
        referenceLinks: [
            { title: "NCBI - Curcumin Research", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5664031/" },
            { title: "Mayo Clinic - Turmeric Benefits", url: "https://www.mayoclinic.org/drugs-supplements-turmeric/art-20362874" }
        ],
        tourCategories: ["digestive"],
        detailedInfo: {
            cultivation: "Thrives in warm, humid conditions with temperatures between 20-30°C.",
            preparation: "Fresh root, dried powder, or standardized curcumin extracts.",
            precautions: "May increase bleeding risk and interact with blood thinners.",
            keyProperties: ["Anti-inflammatory", "Antioxidant", "Antimicrobial", "Hepatoprotective"],
            partsUsed: "Rhizome"
        }
    },
    {
        id: 5,
        name: "Aloe Vera",
        scientificName: "Aloe barbadensis miller",
        category: "ayurveda",
        region: "plains",
        image: "https://media.istockphoto.com/id/1395363253/photo/aloe-vera-with-slices-on-wooden-background-medicine-plant-for-health-and-beauty.jpg?s=612x612&w=0&k=20&c=faJAm-ueeZfk0rW7sFo4S6RCjeMfgNiz0HlH9d1rwLM=",
        description: "A succulent plant species known for its thick, fleshy leaves containing a clear gel with remarkable healing properties.",
        uses: ["Skin burns and wounds", "Digestive issues", "Diabetes management"],
        referenceLinks: [
            { title: "NCBI - Aloe Vera Research", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2763246/" },
            { title: "Journal of Dermatology - Aloe Vera", url: "https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1346-8138.1998.tb02442.x" }
        ],
        tourCategories: ["digestive", "skincare"],
        detailedInfo: {
            cultivation: "Drought-resistant, prefers bright indirect light and well-draining soil.",
            preparation: "Fresh gel from leaves, juice, or commercial preparations.",
            precautions: "Oral consumption may cause digestive upset in some individuals.",
            keyProperties: ["Anti-inflammatory", "Wound healing", "Moisturizing", "Laxative"],
            partsUsed: "Leaf gel and leaf juice"
        }
    },
    {
        id: 6,
        name: "Neem",
        scientificName: "Azadirachta indica",
        category: "ayurveda",
        region: "plains",
        image: "https://t3.ftcdn.net/jpg/12/86/26/78/360_F_1286267878_4v8jGSAVoYWKbqcnk1cm7gw07lAb6ia9.jpg",
        description: "A fast-growing evergreen tree known as the 'village pharmacy' for its numerous medicinal properties and pest-repelling qualities.",
        uses: ["Skin diseases", "Dental care", "Natural pest control"],
        referenceLinks: [
            { title: "NCBI - Neem Medicinal Properties", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3695574/" },
            { title: "Indian Journal of Dermatology - Neem", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3263051/" }
        ],
        tourCategories: ["skincare", "immunity"],
        detailedInfo: {
            cultivation: "Hardy tree that grows in various soil types, drought-resistant.",
            preparation: "Leaves, bark, seeds, and oil all have medicinal uses.",
            precautions: "Neem oil should not be consumed; leaves are generally safe in moderation.",
            keyProperties: ["Antimicrobial", "Anti-inflammatory", "Immunomodulatory", "Hepatoprotective"],
            partsUsed: "Leaves, bark, seeds, oil"
        }
    },
    {
        id: 7,
        name: "Brahmi",
        scientificName: "Bacopa monnieri",
        category: "ayurveda",
        region: "plains",
        image: "https://cdn.shopify.com/s/files/1/0658/0522/2123/files/A_Brief_History_of_Brahmi.jpg?v=1729533941",
        description: "A powerful brain tonic herb known for enhancing memory, cognitive function, and mental clarity in Ayurvedic medicine.",
        uses: ["Memory enhancement", "Cognitive function", "Anxiety relief", "Mental clarity"],
        referenceLinks: [
            { title: "NCBI - Brahmi Cognitive Effects", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3746283/" },
            { title: "Psychopharmacology - Bacopa Studies", url: "https://link.springer.com/article/10.1007/s00213-010-1964-9" }
        ],
        tourCategories: ["stress"],
        detailedInfo: {
            cultivation: "Grows well in wetlands, marshy areas, and requires plenty of water.",
            preparation: "Dried leaves as powder, fresh juice, or standardized extract capsules.",
            precautions: "May cause digestive upset in some individuals. Start with small doses.",
            keyProperties: ["Nootropic", "Anxiolytic", "Antioxidant", "Neuroprotective"],
            partsUsed: "Whole plant"
        }
    },
    {
        id: 8,
        name: "Amla (Indian Gooseberry)",
        scientificName: "Phyllanthus emblica",
        category: "ayurveda",
        region: "plains",
        image: "https://img.freepik.com/premium-photo/indian-gooseberry-fruits-amla-phyllanthus-emblica-wooden-bowl-with-green-leaf-isolated-wh_1041545-2443.jpg",
        description: "A nutrient-rich fruit tree considered one of the best sources of vitamin C and a powerful antioxidant in Ayurveda.",
        uses: ["Immunity booster", "Hair and skin health", "Digestive health", "Anti-aging properties"],
        referenceLinks: [
            { title: "NCBI - Amla Antioxidant Properties", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3609356/" },
            { title: "Journal of Food Science - Amla", url: "https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1365-2621.2007.01517.x" }
        ],
        tourCategories: ["immunity", "skincare"],
        detailedInfo: {
            cultivation: "Grows in tropical and subtropical regions, drought-tolerant once established.",
            preparation: "Fresh fruit, juice, powder, or oil extracts for topical use.",
            precautions: "Generally safe, but may interact with anticoagulant medications.",
            keyProperties: ["Antioxidant", "Immunomodulatory", "Anti-aging", "Hepatoprotective"],
            partsUsed: "Fruit"
        }
    },
    {
        id: 9,
        name: "Moringa",
        scientificName: "Moringa oleifera",
        category: "ayurveda",
        region: "plains",
        image: "https://media.istockphoto.com/id/1336503084/photo/nutritional-supplement-moringa-powder-on-rustic-table.jpg?s=612x612&w=0&k=20&c=stwl5qs5ciTMwyuJqOTgXEKAdFgGdAZGv2fMS5lW1WI=",
        description: "Known as the 'Miracle Tree', moringa is packed with vitamins, minerals, and antioxidants, offering exceptional nutritional value.",
        uses: ["Nutritional supplement", "Energy boost", "Anti-inflammatory", "Blood sugar regulation"],
        referenceLinks: [
            { title: "NCBI - Moringa Nutritional Review", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4469423/" },
            { title: "Food & Function - Moringa Benefits", url: "https://pubs.rsc.org/en/content/articlelanding/2014/fo/c4fo00400k" }
        ],
        tourCategories: ["immunity", "skincare"],
        detailedInfo: {
            cultivation: "Fast-growing tree that thrives in tropical and subtropical climates.",
            preparation: "Leaves can be eaten fresh, dried as powder, or made into tea.",
            precautions: "Avoid root and bark extracts during pregnancy. Leaves are generally safe.",
            keyProperties: ["Nutritional", "Antioxidant", "Anti-inflammatory", "Antimicrobial"],
            partsUsed: "Leaves, pods, seeds"
        }
    },
    {
        id: 10,
        name: "Triphala",
        scientificName: "Terminalia chebula, Terminalia bellirica, Phyllanthus emblica",
        category: "ayurveda",
        region: "western-ghats",
        image: "https://www.health.com/thmb/3Qd4ctO4CQg67puPglF-zoEUTL0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Health-GettyImages-991001208-df06404601734639be002c2206a92816.jpg",
        description: "A traditional herbal formulation consisting of three fruits that supports digestive health and acts as a gentle detoxifier.",
        uses: ["Digestive health", "Constipation relief", "Detoxification", "Eye health"],
        referenceLinks: [
            { title: "NCBI - Triphala Research", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3178181/" },
            { title: "International Journal of Ayurveda", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3215317/" }
        ],
        tourCategories: ["digestive"],
        detailedInfo: {
            cultivation: "Combination of three different trees grown in various regions of India.",
            preparation: "Traditionally taken as powder mixed with water or honey.",
            precautions: "Start with small doses. May cause loose stools initially.",
            keyProperties: ["Digestive", "Detoxifying", "Antioxidant", "Laxative"],
            partsUsed: "Fruit (combination of three)"
        }
    },
    {
        id: 11,
        name: "Fenugreek",
        scientificName: "Trigonella foenum-graecum",
        category: "unani",
        region: "plains",
        image: "https://www.viralspices.com/wp-content/uploads/2025/01/Fenugreek-seeds.jpg",
        description: "An annual herb whose seeds are used both as a spice and medicine, particularly valued for blood sugar regulation and lactation support.",
        uses: ["Blood sugar control", "Digestive disorders", "Lactation support", "Cholesterol management"],
        referenceLinks: [
            { title: "NCBI - Fenugreek Diabetes Study", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2928565/" },
            { title: "Nutrition Journal - Fenugreek", url: "https://nutritionj.biomedcentral.com/articles/10.1186/1475-2891-9-59" }
        ],
        tourCategories: ["digestive"],
        detailedInfo: {
            cultivation: "Cool-season crop, grows best in well-drained soils with moderate moisture.",
            preparation: "Seeds can be used whole, ground, or soaked. Also available as capsules.",
            precautions: "May lower blood sugar levels. Monitor if diabetic.",
            keyProperties: ["Hypoglycemic", "Galactagogue", "Anti-inflammatory", "Digestive"],
            partsUsed: "Seeds and leaves"
        }
    },
    {
        id: 12,
        name: "Licorice Root",
        scientificName: "Glycyrrhiza glabra",
        category: "unani",
        region: "himalayan",
        image: "https://res.cloudinary.com/dk0z4ums3/image/upload/v1632135192/attached_image/ungkap-khasiat-licorice-si-manis-yang-diklaim-banyak-manfaatnya.jpg",
        description: "A sweet-tasting root used in traditional medicine systems for respiratory ailments and digestive issues.",
        uses: ["Respiratory disorders", "Digestive ulcers", "Adrenal support", "Throat irritation"],
        referenceLinks: [
            { title: "NCBI - Licorice Root Benefits", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4629407/" },
            { title: "Phytotherapy Research - Glycyrrhiza", url: "https://onlinelibrary.wiley.com/doi/abs/10.1002/ptr.2650020305" }
        ],
        tourCategories: ["immunity"],
        detailedInfo: {
            cultivation: "Grows in temperate climates, requires deep, fertile soil and good drainage.",
            preparation: "Root can be chewed, made into tea, or used as extract.",
            precautions: "Long-term use may cause potassium depletion and blood pressure issues.",
            keyProperties: ["Anti-inflammatory", "Expectorant", "Demulcent", "Antiviral"],
            partsUsed: "Root"
        }
    },
    {
        id: 13,
        name: "Cardamom",
        scientificName: "Elettaria cardamomum",
        category: "siddha",
        region: "western-ghats",
        image: "https://vibrantliving.in/cdn/shop/files/CardamomGreen.png?v=1731059940&width=2048",
        description: "Known as the 'Queen of Spices', cardamom is valued for its aromatic properties and digestive benefits in traditional medicine.",
        uses: ["Digestive disorders", "Bad breath", "Respiratory congestion", "Nausea relief"],
        referenceLinks: [
            { title: "NCBI - Cardamom Health Benefits", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6017004/" },
            { title: "Journal of Nutritional Science", url: "https://www.cambridge.org/core/journals/journal-of-nutritional-science" }
        ],
        tourCategories: ["digestive"],
        detailedInfo: {
            cultivation: "Grows best in warm, humid conditions with well-drained soil and partial shade.",
            preparation: "Seeds can be used whole, ground, or steeped in tea.",
            precautions: "Generally safe in culinary amounts. Large medicinal doses should be avoided during pregnancy.",
            keyProperties: ["Carminative", "Digestive", "Antimicrobial", "Antispasmodic"],
            partsUsed: "Seeds and pods"
        }
    },
    {
        id: 14,
        name: "Cinnamon",
        scientificName: "Cinnamomum verum",
        category: "siddha",
        region: "western-ghats",
        image: "https://images-prod.healthline.com/hlcmsresource/images/AN_images/health-benefits-cinnamon-1296x728.jpg",
        description: "An aromatic spice derived from the inner bark of evergreen trees, valued for its blood sugar regulating properties.",
        uses: ["Blood sugar regulation", "Digestive support", "Anti-inflammatory", "Antimicrobial action"],
        referenceLinks: [
            { title: "NCBI - Cinnamon Diabetes Research", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4003790/" },
            { title: "Diabetes Care - Cinnamon Study", url: "https://care.diabetesjournals.org/content/26/12/3215" }
        ],
        tourCategories: ["immunity"],
        detailedInfo: {
            cultivation: "Grows in tropical climates with high humidity and well-drained soil.",
            preparation: "Bark is dried and used as sticks, powder, or essential oil.",
            precautions: "High doses may interact with blood-thinning medications.",
            keyProperties: ["Hypoglycemic", "Anti-inflammatory", "Antimicrobial", "Antioxidant"],
            partsUsed: "Inner bark"
        }
    },
    {
        id: 15,
        name: "Arnica",
        scientificName: "Arnica montana",
        category: "homeopathy",
        region: "himalayan",
        image: "https://media.sciencephoto.com/b6/40/10/08/b6401008-800px-wm.jpg",
        description: "A mountain herb widely used in homeopathic medicine for treating bruises, muscle soreness, and inflammatory conditions.",
        uses: ["Bruises and trauma", "Muscle soreness", "Wound healing", "Inflammatory conditions"],
        referenceLinks: [
            { title: "NCBI - Arnica Clinical Studies", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3892467/" },
            { title: "BMJ - Arnica for Bruising", url: "https://www.bmj.com/content/323/7315/656" }
        ],
        tourCategories: ["skincare"],
        detailedInfo: {
            cultivation: "Grows in mountainous regions with acidic, well-drained soil and cool temperatures.",
            preparation: "Used in homeopathic dilutions, topical creams, and tinctures.",
            precautions: "Should not be applied to broken skin. Internal use only in homeopathic preparations.",
            keyProperties: ["Anti-inflammatory", "Analgesic", "Wound healing", "Anti-bruising"],
            partsUsed: "Flowers"
        }
    },
{
    id: 16,
    name: "Peppermint",
    scientificName: "Mentha piperita",
    category: "ayurveda",
    region: "plains",
    image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=600",
    description: "A hybrid mint plant with strong aromatic leaves used for digestive relief and respiratory health.",
    uses: ["Digestive disorders", "Headache relief", "Respiratory congestion", "Nausea"],
    referenceLinks: [
        { title: "NCBI - Peppermint Oil Benefits", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4003706/" },
        { title: "Journal of Clinical Gastroenterology", url: "https://journals.lww.com/jcge" }
    ],
    tourCategories: ["digestive"],
    detailedInfo: {
        cultivation: "Grows in moist, well-drained soil with partial shade. Spreads rapidly.",
        preparation: "Fresh or dried leaves for tea, essential oil for topical use.",
        precautions: "May cause heartburn in some individuals. Avoid using oil on infants.",
        keyProperties: ["Carminative", "Antispasmodic", "Analgesic", "Antimicrobial"],
        partsUsed: "Leaves and essential oil"
    }
},
{
    id: 17,
    name: "Chamomile",
    scientificName: "Matricaria chamomilla",
    category: "homeopathy",
    region: "plains",
    image: "https://i.etsystatic.com/27465872/r/il/0355a6/4466425587/il_570xN.4466425587_dh4w.jpg",
    description: "A gentle herb with daisy-like flowers known for its calming and anti-inflammatory properties.",
    uses: ["Sleep disorders", "Anxiety relief", "Digestive upset", "Skin inflammation"],
    referenceLinks: [
        { title: "NCBI - Chamomile Review", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2995283/" },
        { title: "Molecular Medicine Reports", url: "https://www.spandidos-publications.com/mmr" }
    ],
    tourCategories: ["stress", "skincare"],
    detailedInfo: {
        cultivation: "Prefers full sun and well-drained soil. Self-seeds readily.",
        preparation: "Dried flowers for tea, extracts for topical applications.",
        precautions: "May cause allergic reactions in those sensitive to ragweed.",
        keyProperties: ["Sedative", "Anti-inflammatory", "Antispasmodic", "Anxiolytic"],
        partsUsed: "Flowers"
    }
},
{
    id: 18,
    name: "Lavender",
    scientificName: "Lavandula angustifolia",
    category: "ayurveda",
    region: "himalayan",
    image: "https://www.provenwinners.com/sites/provenwinners.com/files/imagecache/500x500/ifa_upload/lavandula_sweet_romance_apj18_7.jpg",
    description: "An aromatic flowering plant renowned for its calming effects and versatile medicinal uses.",
    uses: ["Anxiety and stress", "Insomnia", "Wound healing", "Headaches"],
    referenceLinks: [
        { title: "NCBI - Lavender Aromatherapy", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3612440/" },
        { title: "Phytomedicine Journal", url: "https://www.sciencedirect.com/journal/phytomedicine" }
    ],
    tourCategories: ["stress", "skincare"],
    detailedInfo: {
        cultivation: "Thrives in sunny, well-drained locations. Drought-tolerant once established.",
        preparation: "Essential oil, dried flowers for sachets, teas, and topical preparations.",
        precautions: "May cause drowsiness. Avoid before surgery or with sedatives.",
        keyProperties: ["Anxiolytic", "Sedative", "Antiseptic", "Anti-inflammatory"],
        partsUsed: "Flowers and essential oil"
    }
},
{
    id: 19,
    name: "Eucalyptus",
    scientificName: "Eucalyptus globulus",
    category: "unani",
    region: "western-ghats",
    image: "https://img.freepik.com/premium-photo/closeup-eucalyptus-globulus-with-flowers-leaves-blue-gum-tree-stock-photo-eucalyptus_1055523-118.jpg",
    description: "A tall tree with aromatic leaves containing powerful compounds for respiratory health.",
    uses: ["Respiratory infections", "Congestion relief", "Antimicrobial action", "Pain relief"],
    referenceLinks: [
        { title: "NCBI - Eucalyptus Oil Properties", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3702691/" },
        { title: "Clinical Microbiology Reviews", url: "https://journals.asm.org/journal/cmr" }
    ],
    tourCategories: ["immunity"],
    detailedInfo: {
        cultivation: "Fast-growing in warm climates with full sun. Requires space.",
        preparation: "Steam inhalation with oil, topical balms, tea from leaves.",
        precautions: "Essential oil toxic if ingested. Use only diluted on skin.",
        keyProperties: ["Expectorant", "Antimicrobial", "Anti-inflammatory", "Analgesic"],
        partsUsed: "Leaves and essential oil"
    }
},
{
    id: 20,
    name: "Ginkgo",
    scientificName: "Ginkgo biloba",
    category: "ayurveda",
    region: "himalayan",
    image: "https://umoacosmetics.com/cdn/shop/articles/ginkgo-biloba.jpg?v=1663955748",
    description: "An ancient tree species with fan-shaped leaves known for cognitive enhancement properties.",
    uses: ["Memory improvement", "Cognitive function", "Circulation", "Antioxidant support"],
    referenceLinks: [
        { title: "NCBI - Ginkgo Biloba Effects", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2781098/" },
        { title: "Journal of Alzheimer's Disease", url: "https://content.iospress.com/journals/journal-of-alzheimers-disease" }
    ],
    tourCategories: ["stress"],
    detailedInfo: {
        cultivation: "Hardy tree tolerating various conditions. Slow-growing initially.",
        preparation: "Standardized leaf extracts in capsules or liquid form.",
        precautions: "May increase bleeding risk. Avoid before surgery.",
        keyProperties: ["Neuroprotective", "Antioxidant", "Circulatory", "Anti-inflammatory"],
        partsUsed: "Leaves"
    }
},
{
    id: 21,
    name: "Rosemary",
    scientificName: "Rosmarinus officinalis",
    category: "siddha",
    region: "plains",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5auzS6wmmCRIvoEy9DrgHi1Pt9CaPXlWvNveqpsIDByl6tBQYShse94TGwuWTJNlBXq8&usqp=CAU",
    description: "An aromatic evergreen herb with needle-like leaves used for memory and circulation.",
    uses: ["Memory enhancement", "Digestive support", "Hair growth", "Anti-inflammatory"],
    referenceLinks: [
        { title: "NCBI - Rosemary Cognitive Benefits", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4749867/" },
        { title: "Therapeutic Advances in Psychopharmacology", url: "https://journals.sagepub.com/home/tpp" }
    ],
    tourCategories: ["stress", "skincare"],
    detailedInfo: {
        cultivation: "Prefers full sun and well-drained soil. Drought-tolerant.",
        preparation: "Fresh or dried leaves for tea, essential oil, culinary use.",
        precautions: "High doses may cause seizures. Use caution during pregnancy.",
        keyProperties: ["Cognitive enhancer", "Antioxidant", "Antimicrobial", "Circulatory"],
        partsUsed: "Leaves and flowers"
    }
},
{
    id: 22,
    name: "Shatavari",
    scientificName: "Asparagus racemosus",
    category: "ayurveda",
    region: "western-ghats",
    image: "https://t3.ftcdn.net/jpg/04/92/76/74/360_F_492767489_gMQ75yJbsC3GRlnVrG0qfWTLyLpgtxTW.jpg",
    description: "A climbing plant with tuberous roots, revered as a women's tonic in Ayurveda.",
    uses: ["Women's health", "Hormonal balance", "Digestive support", "Immune system"],
    referenceLinks: [
        { title: "NCBI - Shatavari Review", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3215408/" },
        { title: "Journal of Ethnopharmacology", url: "https://www.sciencedirect.com/journal/journal-of-ethnopharmacology" }
    ],
    tourCategories: ["immunity"],
    detailedInfo: {
        cultivation: "Grows in rocky, gravelly soils in tropical conditions.",
        preparation: "Root powder, capsules, or liquid extracts.",
        precautions: "May affect blood sugar levels. Monitor if diabetic.",
        keyProperties: ["Adaptogenic", "Immunomodulatory", "Galactagogue", "Antioxidant"],
        partsUsed: "Root"
    }
},
{
    id: 23,
    name: "Hibiscus",
    scientificName: "Hibiscus sabdariffa",
    category: "unani",
    region: "coastal",
    image: "https://ikonaromatic.com/cdn/shop/files/hibiscus_safdariffa_seed.jpg?v=1730838420&width=1445",
    description: "A flowering plant with vibrant blooms and calyces used for cardiovascular health.",
    uses: ["Blood pressure regulation", "Cholesterol management", "Antioxidant support", "Weight management"],
    referenceLinks: [
        { title: "NCBI - Hibiscus and Blood Pressure", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5067396/" },
        { title: "Journal of Hypertension", url: "https://journals.lww.com/jhypertension" }
    ],
    tourCategories: ["immunity"],
    detailedInfo: {
        cultivation: "Thrives in warm climates with full sun and moist soil.",
        preparation: "Dried calyces for tea, extracts in supplement form.",
        precautions: "May lower blood pressure significantly. Monitor if on medications.",
        keyProperties: ["Antihypertensive", "Diuretic", "Antioxidant", "Hepatoprotective"],
        partsUsed: "Calyces (flower sepals)"
    }
},
{
    id: 24,
    name: "Guggul",
    scientificName: "Commiphora wightii",
    category: "ayurveda",
    region: "desert",
    image: "https://www.planetayurveda.com/pa-wp-images/commiphora-wightii-planet.JPG",
    description: "A small thorny tree producing resin used for cholesterol and weight management.",
    uses: ["Cholesterol reduction", "Weight management", "Anti-inflammatory", "Arthritis support"],
    referenceLinks: [
        { title: "NCBI - Guggul Lipid Effects", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3210009/" },
        { title: "Alternative Medicine Review", url: "https://altmedrev.com/" }
    ],
    tourCategories: ["immunity"],
    detailedInfo: {
        cultivation: "Grows in arid, rocky areas with minimal water requirements.",
        preparation: "Resin extract in capsules or tablets, standardized preparations.",
        precautions: "May interact with thyroid medications. Avoid during pregnancy.",
        keyProperties: ["Hypolipidemic", "Anti-inflammatory", "Thyroid stimulant", "Antioxidant"],
        partsUsed: "Resin (gum)"
    }
},
{
    id: 25,
    name: "Shankhpushpi",
    scientificName: "Convolvulus pluricaulis",
    category: "ayurveda",
    region: "plains",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGBmHq4EpAUQzzWfgkOPcmksa5_tdBbiXTk7kkGhqdL1khCWcLIBBESZEOncZH1uVsNWw&usqp=CAU",
    description: "A perennial herb with morning glory-like flowers, valued as a brain tonic.",
    uses: ["Memory enhancement", "Anxiety reduction", "Sleep improvement", "Mental clarity"],
    referenceLinks: [
        { title: "NCBI - Shankhpushpi Nootropic Effects", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3897003/" },
        { title: "Pharmacognosy Reviews", url: "https://www.phcogrev.com/" }
    ],
    tourCategories: ["stress"],
    detailedInfo: {
        cultivation: "Grows well in sunny locations with well-drained soil.",
        preparation: "Whole plant powder, juice, or standardized extracts.",
        precautions: "Generally safe. Start with lower doses to assess tolerance.",
        keyProperties: ["Nootropic", "Anxiolytic", "Sedative", "Neuroprotective"],
        partsUsed: "Whole plant"
    }
}
];

// Tour configurations
const tourConfigs = {
    digestive: {
        title: "Digestive Health Garden",
        subtitle: "Digestive Wellness",
        description: "Explore plants that support digestive wellness and gut health.",
        duration: 25,
        plants: [1, 4, 5, 10, 11, 16], // Ginger, Turmeric, Aloe Vera, Triphala, Fenugreek, Peppermint
        category: "digestive"
    },
    immunity: {
        title: "Immunity Boosting Herbs",
        subtitle: "Immune Support",
        description: "Discover powerful plants that strengthen the immune system.",
        duration: 30,
        plants: [2, 6, 8, 12, 19, 22, 23, 24], // Holy Basil, Neem, Amla, Licorice, Eucalyptus, Shatavari, Hibiscus, Guggul
        category: "immune"
    },
    stress: {
        title: "Stress & Anxiety Relief",
        subtitle: "Mental Wellness",
        description: "Learn about adaptogenic herbs for mental wellness.",
        duration: 20,
        plants: [3, 7, 17, 18, 20, 25], // Ashwagandha, Brahmi, Chamomile, Lavender, Ginkgo, Shankhpushpi
        category: "mental"
    },
    skincare: {
        title: "Natural Skincare Garden",
        subtitle: "Skin Health",
        description: "Plants for healthy, glowing skin and healing.",
        duration: 25,
        plants: [5, 6, 9, 15, 18, 21], // Aloe Vera, Neem, Moringa, Arnica, Lavender, Rosemary
        category: "skincare"
    },
    respiratory: {
        title: "Respiratory Health",
        subtitle: "Breathing & Lung Support",
        description: "Herbs that support respiratory function and clear airways.",
        duration: 20,
        plants: [2, 12, 19, 16], // Holy Basil, Licorice Root, Eucalyptus, Peppermint
        category: "respiratory"
    },
    cognitive: {
        title: "Brain & Memory Boost",
        subtitle: "Cognitive Enhancement",
        description: "Enhance memory, focus, and mental clarity naturally.",
        duration: 25,
        plants: [7, 20, 21, 25], // Brahmi, Ginkgo, Rosemary, Shankhpushpi
        category: "cognitive"
    },
    cardiovascular: {
        title: "Heart Health Garden",
        subtitle: "Cardiovascular Support",
        description: "Plants that support heart health and circulation.",
        duration: 20,
        plants: [4, 11, 23, 24], // Turmeric, Fenugreek, Hibiscus, Guggul
        category: "cardiovascular"
    },
    womens_health: {
        title: "Women's Wellness",
        subtitle: "Female Health Support",
        description: "Herbs specifically beneficial for women's health.",
        duration: 20,
        plants: [2, 8, 11, 22], // Holy Basil, Amla, Fenugreek, Shatavari
        category: "womens"
    },
    antiaging: {
        title: "Anti-Aging & Vitality",
        subtitle: "Longevity Support",
        description: "Powerful antioxidants and rejuvenating herbs.",
        duration: 25,
        plants: [4, 8, 9, 20, 23], // Turmeric, Amla, Moringa, Ginkgo, Hibiscus
        category: "antiaging"
    },
    pain_relief: {
        title: "Natural Pain Relief",
        subtitle: "Pain Management",
        description: "Herbs with analgesic and anti-inflammatory properties.",
        duration: 20,
        plants: [1, 4, 15, 16, 19], // Ginger, Turmeric, Arnica, Peppermint, Eucalyptus
        category: "pain"
    }
    }
;

// DOM Elements - Auth
const authContainer = document.getElementById('authContainer');
const mainApp = document.getElementById('mainApp');
const signInPage = document.getElementById('signInPage');
const signUpPage = document.getElementById('signUpPage');
const signInForm = document.getElementById('signInForm');
const signUpForm = document.getElementById('signUpForm');
const forgotPasswordForm = document.getElementById('forgotPasswordForm');
const forgotPasswordModal = document.getElementById('forgotPasswordModal');
const userNameDisplay = document.getElementById('userNameDisplay');
const userDropdown = document.getElementById('userDropdown');

// DOM Elements - Main App
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const regionFilter = document.getElementById('regionFilter');
const useFilter = document.getElementById('useFilter');
const plantsGrid = document.getElementById('plantsGrid');
const myGardenGrid = document.getElementById('myGardenGrid');
const plantCount = document.getElementById('plantCount');
const totalPlants = document.getElementById('totalPlants');
const themeToggle = document.getElementById('themeToggle');
const modal = document.getElementById('plantModal');
const closeModal = document.getElementById('closeModal');
const modalBody = document.getElementById('modalBody');
const tourModal = document.getElementById('tourModal');
const closeTourModal = document.getElementById('closeTourModal');
const tourModalBody = document.getElementById('tourModalBody');
const gardenCount = document.querySelector('.garden-count');
const emptyGarden = document.getElementById('emptyGarden');

// State
let filteredPlants = [...plantsData];
let myGarden = [];
let currentPage = 'plant-gallery';
let currentTour = null;
let currentTourStep = 0;
let autoPlayEnabled = false;
let autoPlayInterval = null;

// Authentication Functions
function switchToSignUp() {
    if (signInPage && signUpPage) {
        signInPage.classList.remove('active');
        signUpPage.classList.add('active');
    }
}


function switchToSignIn() {
    if (signUpPage && signInPage) {
        signUpPage.classList.remove('active');
        signInPage.classList.add('active');
    }
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;

    const toggle = input.nextElementSibling;
    const icon = toggle?.querySelector('i');

    if (input.type === 'password') {
        input.type = 'text';
        if (icon) icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        if (icon) icon.className = 'fas fa-eye';
    }
}

function showMessage(type, message, container) {
    if (!container) return;

    const existingMessage = container.querySelector('.error-message, .success-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'error' ? 'error-message' : 'success-message';
    messageDiv.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'check-circle'}"></i>
        ${message}
    `;

    container.insertBefore(messageDiv, container.firstChild);

    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password && password.length >= 6;
}

function handleSignIn(e) {
    e.preventDefault();
    const email = document.getElementById('signInEmail')?.value;
    const password = document.getElementById('signInPassword')?.value;
    const formContainer = e.target.parentElement;

    // Basic validation
    if (!email || !validateEmail(email)) {
        showMessage('error', 'Please enter a valid email address', formContainer);
        return;
    }

    if (!password || !validatePassword(password)) {
        showMessage('error', 'Password must be at least 6 characters long', formContainer);
        return;
    }

    // Simulate authentication
    const users = JSON.parse(localStorage.getItem('herbalGardenUsers') || '[]');
    const user = users.find(u => u.email === email);

    if (!user || user.password !== password) {
        showMessage('error', 'Invalid email or password', formContainer);
        return;
    }

    // Success
    showMessage('success', 'Welcome back! Redirecting to your garden...', formContainer);

    setTimeout(() => {
        authenticateUser(user);
    }, 1500);
}

function handleSignUp(e) {
    e.preventDefault();
    const name = document.getElementById('signUpName')?.value;
    const email = document.getElementById('signUpEmail')?.value;
    const password = document.getElementById('signUpPassword')?.value;
    const confirmPassword = document.getElementById('confirmPassword')?.value;
    const agreeTerms = document.getElementById('agreeTerms')?.checked;
    const formContainer = e.target.parentElement;

    // Validation
    if (!name || name.trim().length < 2) {
        showMessage('error', 'Please enter your full name', formContainer);
        return;
    }

    if (!email || !validateEmail(email)) {
        showMessage('error', 'Please enter a valid email address', formContainer);
        return;
    }

    if (!password || !validatePassword(password)) {
        showMessage('error', 'Password must be at least 6 characters long', formContainer);
        return;
    }

    if (password !== confirmPassword) {
        showMessage('error', 'Passwords do not match', formContainer);
        return;
    }

    if (!agreeTerms) {
        showMessage('error', 'Please agree to the Terms of Service and Privacy Policy', formContainer);
        return;
    }

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('herbalGardenUsers') || '[]');
    if (users.find(u => u.email === email)) {
        showMessage('error', 'An account with this email already exists', formContainer);
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password,
        createdAt: new Date().toISOString(),
        garden: []
    };

    users.push(newUser);
    localStorage.setItem('herbalGardenUsers', JSON.stringify(users));

    showMessage('success', 'Account created successfully! Welcome to your garden...', formContainer);

    setTimeout(() => {
        authenticateUser(newUser);
    }, 1500);
}

function handleForgotPassword(e) {
    e.preventDefault();
    const email = document.getElementById('resetEmail')?.value;
    const formContainer = e.target.parentElement;

    if (!email || !validateEmail(email)) {
        showMessage('error', 'Please enter a valid email address', formContainer);
        return;
    }

    // Simulate sending reset email
    showMessage('success', 'Password reset link sent to your email!', formContainer);

    setTimeout(() => {
        hideForgotPassword();
    }, 2000);
}

function authenticateUser(user) {
    isAuthenticated = true;
    currentUser = user;

    // Load user's garden from stored data or sessionStorage
    myGarden = user.garden || JSON.parse(sessionStorage.getItem('herbalGarden') || '[]');

    // Update UI
    if (userNameDisplay) {
        userNameDisplay.textContent = user.name.split(' ')[0];
    }
    updateGardenCount();

    // Show main app
    if (authContainer) authContainer.style.display = 'none';
    if (mainApp) {
        mainApp.style.display = 'block';
        mainApp.classList.add('fade-in');
    }

    // Initialize main app
    renderPlants();
    showPage('plant-gallery');
}

function signOut() {
    // Save user's garden before signing out
    if (currentUser && myGarden.length > 0) {
        const users = JSON.parse(localStorage.getItem('herbalGardenUsers') || '[]');
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            users[userIndex].garden = myGarden;
            localStorage.setItem('herbalGardenUsers', JSON.stringify(users));
        }
    }

    // Clear session
    isAuthenticated = false;
    currentUser = null;
    myGarden = [];

    // Hide main app and show auth
    if (mainApp) mainApp.style.display = 'none';
    if (authContainer) authContainer.style.display = 'flex';

    // Reset forms
    if (signInForm) signInForm.reset();
    if (signUpForm) signUpForm.reset();

    // Clear any messages
    document.querySelectorAll('.error-message, .success-message').forEach(msg => msg.remove());

    // Hide user dropdown
    if (userDropdown) userDropdown.classList.remove('active');
}

function showForgotPassword() {
    if (forgotPasswordModal) {
        forgotPasswordModal.style.display = 'block';
    }
}

function hideForgotPassword() {
    if (forgotPasswordModal) {
        forgotPasswordModal.style.display = 'none';
    }
}

function toggleUserMenu() {
    if (userDropdown) {
        userDropdown.classList.toggle('active');
    }
}

function showProfile() {
    if (userDropdown) userDropdown.classList.remove('active');
    showPage('profile');
    renderProfile();
}

function showSettings() {
    if (userDropdown) userDropdown.classList.remove('active');
    alert('Settings panel coming soon!');
}

// Navigation functionality
function showPage(pageId) {
    if (!isAuthenticated) return;

    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });

    // Show selected page
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.remove('hidden');
    }

    // Update navigation active state
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    const activeNav = document.querySelector(`[data-page="${pageId}"]`);
    if (activeNav) {
        activeNav.classList.add('active');
    }

    currentPage = pageId;

    // Render content based on page
    if (pageId === 'plant-gallery') {
        renderPlants();
    } else if (pageId === 'my-garden') {
        renderMyGarden();
    }
}

// Filter plants based on search and filters
function filterPlants() {
    if (!isAuthenticated) return;

    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const categoryValue = categoryFilter ? categoryFilter.value : '';
    const regionValue = regionFilter ? regionFilter.value : '';
    const useValue = useFilter ? useFilter.value : '';

    filteredPlants = plantsData.filter(plant => {
        const matchesSearch = plant.name.toLowerCase().includes(searchTerm) ||
                            plant.scientificName.toLowerCase().includes(searchTerm) ||
                            plant.description.toLowerCase().includes(searchTerm) ||
                            plant.uses.some(use => use.toLowerCase().includes(searchTerm));

        const matchesCategory = !categoryValue || plant.category === categoryValue;
        const matchesRegion = !regionValue || plant.region === regionValue;
        const matchesUse = !useValue || plant.uses.some(use =>
            use.toLowerCase().includes(useValue.toLowerCase())
        );

        return matchesSearch && matchesCategory && matchesRegion && matchesUse;
    });

    renderPlants();
}

// Render plants grid
function renderPlants() {
    if (!plantsGrid || !isAuthenticated) return;

    if (plantCount) plantCount.textContent = filteredPlants.length;
    if (totalPlants) totalPlants.textContent = plantsData.length;

    if (filteredPlants.length === 0) {
        plantsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: #6b7280;">
                <div style="font-size: 3rem; margin-bottom: 16px;">🔍</div>
                <h3 style="font-size: 1.5rem; margin-bottom: 8px; color: #374151;">No plants found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }

    plantsGrid.innerHTML = filteredPlants.map(plant => `
        <div class="plant-card" onclick="showPlantDetails(${plant.id})">
            <div class="plant-image" style="background-image: url('${plant.image}')">
                <div class="plant-category">${plant.category}</div>
            </div>
            <div class="plant-content">
                <div class="plant-header">
                    <h3 class="plant-name">${plant.name}</h3>
                    <p class="plant-scientific">${plant.scientificName}</p>
                </div>
                <p class="plant-description">${plant.description}</p>
                <div class="plant-uses">
                    ${plant.uses.slice(0, 3).map(use => `<span class="use-tag">${use}</span>`).join('')}
                </div>
                <div class="plant-actions">
                    <button class="view-details-btn" onclick="event.stopPropagation(); showPlantDetails(${plant.id})">
                        <i class="fas fa-info-circle"></i>
                        View Details
                    </button>
                    <button class="favorite-btn ${myGarden.includes(plant.id) ? 'active' : ''}"
                            onclick="event.stopPropagation(); toggleFavorite(${plant.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="share-plant-btn" onclick="event.stopPropagation(); sharePlant(${plant.id})">
                        <i class="fas fa-share-alt"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Show plant details modal
function showPlantDetails(plantId) {
    if (!isAuthenticated || !modalBody) return;

    const plant = plantsData.find(p => p.id === plantId);
    if (!plant) return;

    const modelHtml = get3DModelEmbed(plant.name) ? `
        <div style="margin-bottom: 25px;">
            <button class="view-3d-btn" onclick="toggle3DView('${plant.id}')">
                <i class="fas fa-cube"></i> View 3D Model
            </button>
            <div id="model-container-${plant.id}" class="model-container">
                ${get3DModelEmbed(plant.name)}
            </div>
        </div>` : '';

    modalBody.innerHTML = `
        <div class="plant-detail-header" style="background-image: url('${plant.image}'); background-size: cover; background-position: center; height: 250px; position: relative; border-radius: 16px 16px 0 0;">
            <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(0,0,0,0.7)); padding: 20px; color: white; border-radius: 0 0 16px 16px;">
                <h2 style="margin: 0; font-size: 2rem;">${plant.name}</h2>
                <p style="margin: 5px 0 0; font-style: italic; opacity: 0.9;">${plant.scientificName}</p>
            </div>
        </div>
        <div style="padding: 30px;">
            <div style="margin-bottom: 25px;">
                <h3 style="color: #1f2937; margin-bottom: 10px;"><i class="fas fa-leaf" style="color: #10b981; margin-right: 8px;"></i>Description</h3>
                <p style="line-height: 1.6; color: #4b5563;">${plant.description}</p>
            </div>

            <div style="margin-bottom: 25px;">
                <h3 style="color: #1f2937; margin-bottom: 15px;"><i class="fas fa-link" style="color: #10b981; margin-right: 8px;"></i>Scientific References</h3>
                <div style="background: #f8fafc; padding: 20px; border-radius: 12px;">
                    ${plant.referenceLinks.map(link => `
                        <div style="margin-bottom: 10px;">
                            <a href="${link.url}" target="_blank" rel="noopener noreferrer" style="color: #10b981; text-decoration: none; display: flex; align-items: center; gap: 8px; font-size: 0.9rem;">
                                <i class="fas fa-external-link-alt" style="font-size: 0.8rem;"></i>
                                ${link.title}
                            </a>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div style="margin-bottom: 25px;">
                <h3 style="color: #1f2937; margin-bottom: 15px;"><i class="fas fa-seedling" style="color: #10b981; margin-right: 8px;"></i>Key Properties</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px;">
                    ${plant.detailedInfo.keyProperties.map(prop => `
                        <div style="display: flex; align-items: center; gap: 8px; padding: 8px; background: #f8fafc; border-radius: 6px;">
                            <i class="fas fa-check-circle" style="color: #10b981; font-size: 0.9rem;"></i>
                            <span style="font-size: 0.9rem; color: #374151;">${prop}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div style="margin-bottom: 25px;">
                <h3 style="color: #1f2937; margin-bottom: 15px;"><i class="fas fa-heart-pulse" style="color: #10b981; margin-right: 8px;"></i>Medicinal Uses</h3>
                <ul style="list-style: none; padding: 0;">
                    ${plant.uses.map(use => `
                        <li style="display: flex; align-items: center; gap: 10px; padding: 8px 0; border-bottom: 1px solid #f3f4f6;">
                            <i class="fas fa-arrow-right" style="color: #10b981; font-size: 0.8rem;"></i>
                            <span style="color: #374151;">${use}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 25px;">
                <div>
                    <h4 style="color: #1f2937; margin-bottom: 10px;"><i class="fas fa-cogs" style="color: #10b981; margin-right: 8px;"></i>Parts Used</h4>
                    <p style="color: #4b5563; font-size: 0.9rem;">${plant.detailedInfo.partsUsed}</p>
                                    <div style="margin-bottom: 15px;">
                <div>
                    <h4 style="color: #1f2937; margin-bottom: 10px;"><i class="fas fa-tag" style="color: #10b981; margin-right: 8px;"></i>Category</h4>
                    <span style="background: #10b981; color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; text-transform: uppercase;">${plant.category}</span>
                </div>
                                    ${modelHtml}
            </div>

            <div style="margin-bottom: 25px;">
                <h4 style="color: #1f2937; margin-bottom: 10px;"><i class="fas fa-flask" style="color: #10b981; margin-right: 8px;"></i>Preparation</h4>
                <p style="color: #4b5563; line-height: 1.6; font-size: 0.9rem;">${plant.detailedInfo.preparation}</p>
            </div>

            <div style="background: #fef3c7; padding: 20px; border-radius: 12px; border-left: 4px solid #f59e0b;">
                <h4 style="color: #92400e; margin-bottom: 10px;"><i class="fas fa-exclamation-triangle" style="margin-right: 8px;"></i>Precautions</h4>
                <p style="color: #92400e; line-height: 1.6; font-size: 0.9rem; margin: 0;">${plant.detailedInfo.precautions}</p>
            </div>
        </div>
    `;

    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Hide plant details modal
function hideModal() {
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
            // Reset any active 3D views
            document.querySelectorAll('.model-container').forEach(container => {
                container.classList.remove('active');
            });
    }
}

    
// Toggle favorite plant
function toggleFavorite(plantId) {
    if (!isAuthenticated) return;

    if (myGarden.includes(plantId)) {
        myGarden = myGarden.filter(id => id !== plantId);
    } else {
        myGarden.push(plantId);
    }

    // Update user's garden in localStorage if authenticated
    if (currentUser) {
        const users = JSON.parse(localStorage.getItem('herbalGardenUsers') || '[]');
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            users[userIndex].garden = myGarden;
            localStorage.setItem('herbalGardenUsers', JSON.stringify(users));
        }
    }

    updateGardenCount();

    // Update UI
    renderPlants();
    if (currentPage === 'my-garden') {
        renderMyGarden();
    }
}

// Share plant
function sharePlant(plantId) {
    const plant = plantsData.find(p => p.id === plantId);
    if (!plant) return;

    if (navigator.share) {
        navigator.share({
            title: `${plant.name} - Virtual Herbal Garden`,
            text: `Learn about ${plant.name} (${plant.scientificName}) and its medicinal properties`,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const shareText = `Check out ${plant.name} (${plant.scientificName}) on Virtual Herbal Garden: ${window.location.href}`;
        if (navigator.clipboard) {
            navigator.clipboard.writeText(shareText);
            alert('Link copied to clipboard!');
        } else {
            alert(`Share this plant: ${shareText}`);
        }
    }
}

// Update garden count
function updateGardenCount() {
    if (gardenCount) {
        gardenCount.textContent = myGarden.length;
    }
}

// Render My Garden page
function renderMyGarden() {
    if (!myGardenGrid || !emptyGarden || !isAuthenticated) return;

    if (myGarden.length === 0) {
        myGardenGrid.style.display = 'none';
        emptyGarden.style.display = 'block';
        return;
    }

    myGardenGrid.style.display = 'grid';
    emptyGarden.style.display = 'none';

    const gardenPlants = plantsData.filter(plant => myGarden.includes(plant.id));

    myGardenGrid.innerHTML = gardenPlants.map(plant => `
        <div class="plant-card" onclick="showPlantDetails(${plant.id})">
            <div class="plant-image" style="background-image: url('${plant.image}')">
                <div class="plant-category">${plant.category}</div>
            </div>
            <div class="plant-content">
                <div class="plant-header">
                    <h3 class="plant-name">${plant.name}</h3>
                    <p class="plant-scientific">${plant.scientificName}</p>
                </div>
                <p class="plant-description">${plant.description}</p>
                <div class="plant-uses">
                    ${plant.uses.slice(0, 3).map(use => `<span class="use-tag">${use}</span>`).join('')}
                </div>
                <div class="plant-actions">
                    <button class="view-details-btn" onclick="event.stopPropagation(); showPlantDetails(${plant.id})">
                        <i class="fas fa-info-circle"></i>
                        View Details
                    </button>
                    <button class="favorite-btn active" onclick="event.stopPropagation(); toggleFavorite(${plant.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="share-plant-btn" onclick="event.stopPropagation(); sharePlant(${plant.id})">
                        <i class="fas fa-share-alt"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Export garden
function exportGarden() {
    if (!isAuthenticated || myGarden.length === 0) {
        alert('Your garden is empty. Add some plants first!');
        return;
    }

    const gardenPlants = plantsData.filter(plant => myGarden.includes(plant.id));
    const exportData = {
        exportDate: new Date().toISOString(),
        user: currentUser?.name || 'User',
        totalPlants: gardenPlants.length,
        plants: gardenPlants.map(plant => ({
            name: plant.name,
            scientificName: plant.scientificName,
            category: plant.category,
            uses: plant.uses,
            keyProperties: plant.detailedInfo.keyProperties,
            referenceLinks: plant.referenceLinks
        }))
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

    const userName = currentUser?.name?.replace(/\s+/g, '-') || 'user';
    const exportFileDefaultName = `${userName}-herbal-garden-${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

// Tour functionality
function startTour(tourType) {
    if (!isAuthenticated) return;

    currentTour = tourConfigs[tourType];
    if (!currentTour) return;

    currentTourStep = 0;
    autoPlayEnabled = false;
    showTourModal();
    renderTourStep();
}

function showTourModal() {
    if (tourModal) {
        tourModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function hideTourModal() {
    if (tourModal) {
        tourModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Stop auto-play if running
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
        autoPlayEnabled = false;
    }

    currentTour = null;
    currentTourStep = 0;
}

function renderTourStep() {
    if (!currentTour || !tourModalBody) return;

    const plantId = currentTour.plants[currentTourStep];
    const plant = plantsData.find(p => p.id === plantId);
    if (!plant) return;

    const totalSteps = currentTour.plants.length;
    const progress = ((currentTourStep + 1) / totalSteps) * 100;

    tourModalBody.innerHTML = `
        <div class="tour-header-section">
            <h2 class="tour-title">${currentTour.title}</h2>
            <p class="tour-subtitle">${currentTour.subtitle}</p>
            <div class="tour-duration-info">
                <span><i class="fas fa-clock"></i> Tour duration: ${currentTour.duration} minutes</span>
                <span><i class="fas fa-leaf"></i> Plant ${currentTourStep + 1} of ${totalSteps}</span>
            </div>
            <p style="opacity: 0.9; margin: 10px 0;">${currentTour.description}</p>
            <div class="tour-progress-container">
                <div class="tour-progress-bar" style="width: ${progress}%"></div>
            </div>
        </div>

        <div class="tour-plant-section">
            <div class="tour-plant-header">
                <div class="tour-plant-image" style="background-image: url('${plant.image}')"></div>
                <div class="tour-plant-info">
                    <h3>${plant.name}</h3>
                    <p class="tour-plant-scientific">${plant.scientificName}</p>
                    <div class="tour-plant-tags">
                        ${plant.uses.slice(0, 3).map(use => `<span class="tour-plant-tag">${use}</span>`).join('')}
                    </div>
                </div>
            </div>

            <div class="tour-plant-content">
                <h4><i class="fas fa-info-circle"></i> About This Plant</h4>
                <p>${plant.description}</p>

                <h4><i class="fas fa-seedling"></i> Key Properties</h4>
                <div class="key-properties">
                    <div class="properties-grid">
                        ${plant.detailedInfo.keyProperties.map(prop => `
                            <div class="property-item">
                                <i class="fas fa-check-circle"></i>
                                <span>${prop}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="medicinal-uses">
                    <h4><i class="fas fa-heart-pulse"></i> Key Medicinal Uses</h4>
                    <ul class="uses-list">
                        ${plant.uses.map(use => `
                            <li>
                                <i class="fas fa-leaf"></i>
                                <span>${use}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 20px 0;">
                    <div>
                        <h4><i class="fas fa-cogs"></i> Parts Used:</h4>
                        <p style="color: #6b7280; margin: 5px 0;">${plant.detailedInfo.partsUsed}</p>
                    </div>
                    <div>
                        <h4><i class="fas fa-tag"></i> Category:</h4>
                        <p style="color: #6b7280; margin: 5px 0; text-transform: uppercase;">${plant.category}</p>
                    </div>
                </div>
            </div>

            <div class="tour-controls">
                <button class="control-btn" onclick="restartTour()">
                    <i class="fas fa-redo"></i>
                    Restart
                </button>
                <button class="control-btn ${autoPlayEnabled ? 'active' : ''}" onclick="toggleAutoPlay()">
                    <i class="fas fa-play"></i>
                    Auto-Play
                </button>
                <button class="control-btn" onclick="showTourGuide()">
                    <i class="fas fa-map"></i>
                    Show Guide
                </button>
            </div>

            <div class="tour-steps">
                ${currentTour.plants.map((plantId, index) => {
                    let stepClass = 'upcoming';
                    if (index < currentTourStep) stepClass = 'completed';
                    if (index === currentTourStep) stepClass = 'active';

                    return `<div class="tour-step ${stepClass}" onclick="jumpToTourStep(${index})">${index + 1}</div>`;
                }).join('')}
            </div>
        </div>

        <div class="tour-navigation">
            <div class="tour-nav-info">
                <span>Plant ${currentTourStep + 1} of ${totalSteps}</span>
                <span>•</span>
                <span>${Math.round(progress)}% Complete</span>
            </div>
            <div class="tour-nav-buttons">
                <button class="tour-nav-btn secondary" onclick="previousTourStep()" ${currentTourStep === 0 ? 'disabled' : ''}>
                    <i class="fas fa-arrow-left"></i>
                    Previous
                </button>
                ${currentTourStep === totalSteps - 1 ?
                    `<button class="tour-nav-btn primary" onclick="completeTour()">
                        <i class="fas fa-check"></i>
                        Complete
                    </button>` :
                    `<button class="tour-nav-btn primary" onclick="nextTourStep()">
                        Next
                        <i class="fas fa-arrow-right"></i>
                    </button>`
                }
            </div>
        </div>
    `;
}

function previousTourStep() {
    if (currentTourStep > 0) {
        currentTourStep--;
        renderTourStep();
    }
}

function nextTourStep() {
    if (currentTour && currentTourStep < currentTour.plants.length - 1) {
        currentTourStep++;
        renderTourStep();
    }
}

function jumpToTourStep(stepIndex) {
    if (currentTour && stepIndex >= 0 && stepIndex < currentTour.plants.length) {
        currentTourStep = stepIndex;
        renderTourStep();
    }
}

function restartTour() {
    currentTourStep = 0;
    renderTourStep();
}

function completeTour() {
    if (currentTour) {
        alert(`Congratulations! You've completed the ${currentTour.title} tour. Thank you for exploring the world of medicinal plants with us!`);
    }
    hideTourModal();
}

function toggleAutoPlay() {
    autoPlayEnabled = !autoPlayEnabled;

    if (autoPlayEnabled && currentTour) {
        autoPlayInterval = setInterval(() => {
            if (currentTourStep < currentTour.plants.length - 1) {
                nextTourStep();
            } else {
                // Tour completed
                autoPlayEnabled = false;
                clearInterval(autoPlayInterval);
                completeTour();
            }
        }, 8000); // 8 seconds per step
    } else {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    }

    renderTourStep();
}

function showTourGuide() {
    if (!currentTour) return;

    const guideContent = `Welcome to the ${currentTour.title}!\n\nNavigation Tips:\n• Use Previous/Next buttons to navigate\n• Click on step numbers to jump to any plant\n• Enable Auto-Play for a hands-free experience\n• Each plant shows detailed medicinal information\n\nPlants in this tour:\n${currentTour.plants.map(plantId => {
        const plant = plantsData.find(p => p.id === plantId);
        return plant ? `• ${plant.name} (${plant.scientificName})` : '';
    }).join('\n')}`;

    alert(guideContent);
}

// Theme functionality
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');

    // Update theme toggle icon
    if (themeToggle) {
        const themeIcon = themeToggle.querySelector('i');
        if (themeIcon) {
            themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    // Save preference
    localStorage.setItem('herbalGardenTheme', isDark ? 'dark' : 'light');
}

function loadThemePreference() {
    const savedTheme = localStorage.getItem('herbalGardenTheme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        if (themeToggle) {
            const themeIcon = themeToggle.querySelector('i');
            if (themeIcon) {
                themeIcon.className = 'fas fa-sun';
            }
        }
    }
}

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Event Listeners Setup
function setupEventListeners() {
    // Authentication event listeners
    if (signInForm) signInForm.addEventListener('submit', handleSignIn);
    if (signUpForm) signUpForm.addEventListener('submit', handleSignUp);
    if (forgotPasswordForm) forgotPasswordForm.addEventListener('submit', handleForgotPassword);

    // Auth button listeners
    document.querySelectorAll('#signInBtn, #signInBtn2').forEach(btn => {
        btn.addEventListener('click', switchToSignIn);
    });

    document.querySelectorAll('#signUpBtn, #signUpBtn2').forEach(btn => {
        btn.addEventListener('click', switchToSignUp);
    });

    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            if (!isAuthenticated) return;
            const page = this.dataset.page;
            showPage(page);
        });
    });

    // Search and filters
    if (searchInput) searchInput.addEventListener('input', debounce(filterPlants, 300));
    if (categoryFilter) categoryFilter.addEventListener('change', filterPlants);
    if (regionFilter) regionFilter.addEventListener('change', filterPlants);
    if (useFilter) useFilter.addEventListener('change', filterPlants);

    // Theme and modal
    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
    if (closeModal) closeModal.addEventListener('click', hideModal);
    if (closeTourModal) closeTourModal.addEventListener('click', hideTourModal);

    // Export button
    const exportBtn = document.querySelector('.export-btn');
    if (exportBtn) exportBtn.addEventListener('click', exportGarden);

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            hideModal();
        }
        if (event.target === tourModal) {
            hideTourModal();
        }
        if (event.target === forgotPasswordModal) {
            hideForgotPassword();
        }
        // Close user dropdown when clicking outside
        if (!event.target.closest('.user-menu')) {
            if (userDropdown) userDropdown.classList.remove('active');
        }
    });

    // Keyboard accessibility
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            if (modal && modal.style.display === 'block') {
                hideModal();
            }
            if (tourModal && tourModal.style.display === 'block') {
                hideTourModal();
            }
            if (forgotPasswordModal && forgotPasswordModal.style.display === 'block') {
                hideForgotPassword();
            }
            if (userDropdown) userDropdown.classList.remove('active');
        }
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize session storage for garden if not exists
    if (!sessionStorage.getItem('herbalGarden')) {
        sessionStorage.setItem('herbalGarden', JSON.stringify([]));
    }
    myGarden = JSON.parse(sessionStorage.getItem('herbalGarden') || '[]');

    // Show authentication pages initially
    if (authContainer) authContainer.style.display = 'flex';
    if (mainApp) mainApp.style.display = 'none';

    setupEventListeners();
    loadThemePreference();
    updateGardenCount();
});

// Profile functionality
function calculateUserStats() {
    const totalPlants = plantsData.length;
    const bookmarkedPlants = myGarden.length;
    const completedTours = 0; // Would be tracked in real app
    const gardenProgress = Math.round((bookmarkedPlants / totalPlants) * 100);
    const tourProgress = 0; // Would be calculated based on completed tours
    
    return {
        bookmarkedPlants,
        completedTours,
        gardenProgress,
        tourProgress,
        totalPlants
    };
}

function renderProfile() {
    if (!isAuthenticated || !currentUser) return;

    const stats = calculateUserStats();
    const profilePage = document.getElementById('profile-page');
    if (!profilePage) return;

    profilePage.innerHTML = `
        <section class="profile-section">
            <div class="container">
                <div class="profile-container">
                    <div class="profile-header">
                        <div class="profile-avatar">
                            <span class="avatar-letter">${currentUser.name.charAt(0).toUpperCase()}</span>
                        </div>
                        <div class="profile-info">
                            <h2>${currentUser.name}</h2>
                            <p class="email"><i class="fas fa-envelope"></i> ${currentUser.email}</p>
                            <p class="member-since"><i class="fas fa-calendar"></i> Member since ${new Date(currentUser.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                        </div>
                        <div class="profile-actions">
                            <button class="btn-edit" onclick="showEditProfile()"><i class="fas fa-edit"></i> Edit</button>
                            <button class="btn-signout" onclick="signOut()"><i class="fas fa-sign-out-alt"></i> Sign Out</button>
                        </div>
                    </div>

                    <div class="stats-grid">
                        <div class="stat-card">
                            <i class="fas fa-leaf"></i>
                            <h3>${stats.bookmarkedPlants}</h3>
                            <p>Bookmarked Plants</p>
                        </div>
                        <div class="stat-card">
                            <i class="fas fa-route"></i>
                            <h3>${stats.completedTours}</h3>
                            <p>Tours Completed</p>
                        </div>
                        <div class="stat-card">
                            <i class="fas fa-seedling"></i>
                            <h3>${stats.gardenProgress}%</h3>
                            <p>Garden Progress</p>
                        </div>
                        <div class="stat-card">
                            <i class="fas fa-map-signs"></i>
                            <h3>${stats.tourProgress}%</h3>
                            <p>Tour Progress</p>
                        </div>
                    </div>

                    <div class="achievements-section">
                        <h3><i class="fas fa-trophy"></i> Achievements</h3>
                        <p class="section-desc">Your progress in the Virtual Herbal Garden</p>
                        
                        <div class="achievements-grid">
                            <div class="achievement-column">
                                <h4>Plant Collection</h4>
                                <div class="achievement-item">
                                    <span class="status ${stats.bookmarkedPlants > 0 ? 'completed' : 'not-yet'}">${stats.bookmarkedPlants > 0 ? 'Completed' : 'Not yet'}</span>
                                    <span>First Plant Bookmarked</span>
                                </div>
                                <div class="achievement-item">
                                    <span class="progress">${Math.min(stats.bookmarkedPlants, 3)}/3</span>
                                    <span>Herbal Enthusiast (3 plants)</span>
                                </div>
                                <div class="achievement-item">
                                    <span class="progress">${stats.bookmarkedPlants}/${stats.totalPlants}</span>
                                    <span>Garden Master (All plants)</span>
                                </div>
                            </div>
                            
                            <div class="achievement-column">
                                <h4>Virtual Tours</h4>
                                <div class="achievement-item">
                                    <span class="status ${stats.completedTours > 0 ? 'completed' : 'not-yet'}">${stats.completedTours > 0 ? 'Completed' : 'Not yet'}</span>
                                    <span>First Tour Completed</span>
                                </div>
                                <div class="achievement-item">
                                    <span class="progress">${stats.completedTours}/2</span>
                                    <span>Tour Explorer (2 tours)</span>
                                </div>
                                <div class="achievement-item">
                                    <span class="progress">${stats.completedTours}/6</span>
                                    <span>Master Explorer (All tours)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="account-section">
                        <div class="account-info">
                            <h3><i class="fas fa-user-circle"></i> Account Information</h3>
                            <p class="section-desc">Your account details and preferences</p>
                            
                            <div class="info-grid">
                                <div class="personal-info">
                                    <h4>Personal Information</h4>
                                    <div class="info-item">
                                        <span class="label">Full Name:</span>
                                        <span class="value">${currentUser.name}</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="label">Email:</span>
                                        <span class="value">${currentUser.email}</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="label">Member Since:</span>
                                        <span class="value">${new Date(currentUser.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                                    </div>
                                </div>
                                
                                <div class="activity-summary">
                                    <h4>Activity Summary</h4>
                                    <div class="info-item">
                                        <span class="label">Plants Bookmarked:</span>
                                        <span class="value">${stats.bookmarkedPlants} of ${stats.totalPlants}</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="label">Tours Completed:</span>
                                        <span class="value">${stats.completedTours} of 6</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="label">Garden Progress:</span>
                                        <span class="value">${stats.gardenProgress}%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

function showEditProfile() {
    const modalContent = `
        <div class="edit-profile-form" style="padding: 30px;">
            <h2 style="margin-bottom: 20px; color: #1f2937;">Edit Profile</h2>
            <form id="editProfileForm">
                <div class="form-group">
                    <label for="editName">Full Name</label>
                    <div class="input-wrapper">
                        <i class="fas fa-user"></i>
                        <input type="text" id="editName" value="${currentUser.name}" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="editEmail">Email Address</label>
                    <div class="input-wrapper">
                        <i class="fas fa-envelope"></i>
                        <input type="email" id="editEmail" value="${currentUser.email}" required>
                    </div>
                </div>
                <button type="submit" class="submit-btn">
                    <i class="fas fa-save"></i>
                    Save Changes
                </button>
            </form>
        </div>
    `;
    
    modalBody.innerHTML = modalContent;
    modal.style.display = 'block';
    
    const editProfileForm = document.getElementById('editProfileForm');
    editProfileForm.addEventListener('submit', handleProfileEdit);
}

function handleProfileEdit(e) {
    e.preventDefault();
    
    const newName = document.getElementById('editName').value.trim();
    const newEmail = document.getElementById('editEmail').value.trim();
    
    if (!newName || !validateEmail(newEmail)) {
        alert('Please enter valid information');
        return;
    }
    
    // Update user information
    currentUser.name = newName;
    currentUser.email = newEmail;
    
    // Update in localStorage
    const users = JSON.parse(localStorage.getItem('herbalGardenUsers') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('herbalGardenUsers', JSON.stringify(users));
    }
    
    // Update UI
    userNameDisplay.textContent = newName;
    renderProfile();
    hideModal();
}

// Global functions for onclick handlers (making them available to HTML)
window.showPlantDetails = showPlantDetails;
window.toggleFavorite = toggleFavorite;
window.sharePlant = sharePlant;
window.showPage = showPage;
window.startTour = startTour;
window.previousTourStep = previousTourStep;
window.nextTourStep = nextTourStep;
window.jumpToTourStep = jumpToTourStep;
window.restartTour = restartTour;
window.completeTour = completeTour;
window.toggleAutoPlay = toggleAutoPlay;
window.showTourGuide = showTourGuide;
window.togglePassword = togglePassword;
window.showForgotPassword = showForgotPassword;
window.hideForgotPassword = hideForgotPassword;
window.toggleUserMenu = toggleUserMenu;
window.showProfile = showProfile;
window.showSettings = showSettings;
window.signOut = signOut;
// Add these new functions to your existing script.js file

// Profile functionality
function showProfile() {
    if (userDropdown) userDropdown.classList.remove('active');
    showPage('profile');
}
function get3DModelEmbed(plantName) {
    const models = {
        "Ashwagandha": '<div class="sketchfab-embed-wrapper"><iframe title="Ashwagandha" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/c6876e8e2fc44ca8a56342d3cc67febf/embed"></iframe></div>',
        "Peppermint": '<div class="sketchfab-embed-wrapper"><iframe title="mint leaves pots_Obj" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/3dbcc9fe5cdb45deaefbf8bc450df52b/embed"></iframe></div>',
        "Chamomile": '<div class="sketchfab-embed-wrapper"><iframe title="Chamomile flowers, rigged, animated" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/db21ed1441c841e983dd893366448838/embed"></iframe></div>',
        "Lavender": '<div class="sketchfab-embed-wrapper"><iframe title="lavender_vase" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/7c92205759f24f8fb0a0974d192e2c74/embed"></iframe></div>',
        "Aloe Vera": '<div class="sketchfab-embed-wrapper"><iframe title="Aloe vera plant" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/66c6699e50ab4863989777f920a981dd/embed"></iframe></div>',
        "Neem": '<div class="sketchfab-embed-wrapper"><iframe title="Neem Tree" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/03edef8009d942d3a3db6fa64cecbe56/embed"></iframe></div>',
        "Brahmi": '<div class="sketchfab-embed-wrapper"><iframe title="brahmi plant" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/24fc0ecfccc74f589ec4abe443514ba1/embed"></iframe></div>',
        "Amla": '<div class="sketchfab-embed-wrapper"><iframe title="amla plant containing fruits" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/9515712abbfa469a96fc6440a79a144e/embed"></iframe></div>',
        "Moringa": '<div class="sketchfab-embed-wrapper"><iframe title="Moringa" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/8807f88d6c9f45ba8c90cb6a7a0d2956/embed"></iframe></div>',
        "Triphala": '<div class="sketchfab-embed-wrapper"><iframe title="Termanalia chebula - Black myrobalan" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/dfbec6b2245e4cd5875cbc5052091c7b/embed"></iframe></div>',
        "Fenugreek": '<div class="sketchfab-embed-wrapper"><iframe title="fenugreek plant in pot" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/81f3b0e19eff4c6a985e5ddab4eb6559/embed"></iframe></div>',
        "Licorice Root": '<div class="sketchfab-embed-wrapper"><iframe title="Licorice Plant Blooms" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/c0cde9c305bf4145b9cb52437cb635ca/embed"></iframe></div>',
        "Eucalyptus": '<div class="sketchfab-embed-wrapper"><iframe title="Eucalyptus Tree" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/d021e7909df44e03b976c1374bfab9dc/embed"></iframe></div>',
        "Ginkgo": '<div class="sketchfab-embed-wrapper"><iframe title="CC0 イチョウ ギンナン 銀杏, Ginkgo biloba" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/f97f1651640e41e781f693bb1a1f7ba2/embed"></iframe></div>',
        "Rosemary": '<div class="sketchfab-embed-wrapper"><iframe title="Rosemary" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/e5cb5a1d273f46bcb8587079c13de8a5/embed"></iframe></div>',
        "Cardamom": '<div class="sketchfab-embed-wrapper"><iframe title="Cardamom" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/183ad6ba51524559876aa49648b24091/embed"></iframe></div>',
        "Cinnamon": '<div class="sketchfab-embed-wrapper"><iframe title="Cinnamomum verum - Cinnamon bark tree" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/0a3808faa9684de2b089dda04978604c/embed"></iframe></div>',
        "Arnica": '<div class="sketchfab-embed-wrapper"><iframe title="arnica" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/71df4c61cef44fbd8b113916c221eac9/embed"></iframe></div>',
        "Hibiscus": '<div class="sketchfab-embed-wrapper"><iframe title="CC0 ハイビスカス🌺 赤 Hibiscus cv. Red" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/8992b6b94b094a069930104a32d5e9f5/embed"></iframe></div>'
    };
    return models[plantName] || '';
}
window.toggle3DView = function(plantId) {
    const container = document.getElementById(`model-container-${plantId}`);
    if (container) {
        container.classList.toggle('active');
    }
};


function calculateUserStats() {
    const totalPlants = plantsData.length;
    const bookmarkedPlants = myGarden.length;
    const completedTours = 0; // This would be tracked in a real app
    const gardenProgress = Math.round((bookmarkedPlants / totalPlants) * 100);
    const tourProgress = 0; // This would be calculated based on completed tours
    
    return {
        bookmarkedPlants,
        completedTours,
        gardenProgress,
        tourProgress,
        totalPlants
    };
}

function getAchievements() {
    const stats = calculateUserStats();
    
    return [
        {
            id: 'first-plant',
            title: 'First Plant Bookmarked',
            description: 'Bookmark your first medicinal plant',
            progress: stats.bookmarkedPlants >= 1 ? '1/1' : '0/1',
            status: stats.bookmarkedPlants >= 1 ? 'completed' : 'locked'
        },
        {
            id: 'herbal-enthusiast',
            title: 'Herbal Enthusiast (3 plants)',
            description: 'Bookmark 3 different medicinal plants',
            progress: `${Math.min(stats.bookmarkedPlants, 3)}/3`,
            status: stats.bookmarkedPlants >= 3 ? 'completed' : 'progress'
        },
        {
            id: 'garden-master',
            title: 'Garden Master (All plants)',
            description: 'Bookmark all available medicinal plants',
            progress: `${stats.bookmarkedPlants}/${stats.totalPlants}`,
            status: stats.bookmarkedPlants >= stats.totalPlants ? 'completed' : 'progress'
        }
    ];
}

function getTourAchievements() {
    const stats = calculateUserStats();
    
    return [
        {
            id: 'first-tour',
            title: 'First Tour Completed',
            description: 'Complete your first virtual tour',
            progress: stats.completedTours >= 1 ? '1/1' : '0/1',
            status: stats.completedTours >= 1 ? 'completed' : 'locked'
        },
        {
            id: 'tour-explorer',
            title: 'Tour Explorer (2 tours)',
            description: 'Complete 2 different virtual tours',
            progress: `${Math.min(stats.completedTours, 2)}/2`,
            status: stats.completedTours >= 2 ? 'completed' : 'progress'
        },
        {
            id: 'master-explorer',
            title: 'Master Explorer (All tours)',
            description: 'Complete all available virtual tours',
            progress: `${stats.completedTours}/4`,
            status: stats.completedTours >= 4 ? 'completed' : 'progress'
        }
    ];
}

function renderProfile() {
    if (!isAuthenticated || !currentUser) return;

    const stats = calculateUserStats();
    const achievements = getAchievements();
    const tourAchievements = getTourAchievements();
    
    const profilePage = document.getElementById('profile-page');
    if (!profilePage) return;

    profilePage.innerHTML = `
        <section class="profile-section">
            <div class="container">
                <div class="profile-header">
                    <div class="profile-info">
                        <div class="profile-avatar">
                            ${currentUser.name.charAt(0).toUpperCase()}
                        </div>
                        <div class="profile-details">
                            <h1>${currentUser.name}</h1>
                            <div class="profile-email">
                                <i class="fas fa-envelope"></i>
                                ${currentUser.email}
                            </div>
                            <div class="profile-member-since">
                                <i class="fas fa-calendar"></i>
                                Member since ${new Date(currentUser.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                            </div>
                        </div>
                        <div class="profile-actions">
                            <button class="profile-btn" onclick="showEditProfile()">
                                <i class="fas fa-edit"></i>
                                Edit
                            </button>
                            <button class="profile-btn primary" onclick="signOut()">
                                <i class="fas fa-sign-out-alt"></i>
                                Sign Out
                            </button>
                        </div>
                    </div>
                </div>

                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-icon plants">
                            <i class="fas fa-leaf"></i>
                        </div>
                        <div class="stat-number">${stats.bookmarkedPlants}</div>
                        <div class="stat-label">Bookmarked Plants</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon tours">
                            <i class="fas fa-map-marker-alt"></i>
                        </div>
                        <div class="stat-number">${stats.completedTours}</div>
                        <div class="stat-label">Tours Completed</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon progress">
                            <i class="fas fa-user"></i>
                        </div>
                        <div class="stat-number">${stats.gardenProgress}%</div>
                        <div class="stat-label">Garden Progress</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon tour-progress">
                            <i class="fas fa-cog"></i>
                        </div>
                        <div class="stat-number">${stats.tourProgress}%</div>
                        <div class="stat-label">Tour Progress</div>
                    </div>
                </div>

                <div class="profile-content">
                    <div class="content-section">
                        <div class="section-title">
                            <i class="fas fa-trophy"></i>
                            Achievements
                        </div>
                        <div class="section-subtitle">Your progress in the Virtual Herbal Garden</div>
                        
                        <h4 style="color: #1f2937; font-weight: 600; margin: 20px 0 15px 0;">Plant Collection</h4>
                        ${achievements.map(achievement => `
                            <div class="achievement-item">
                                <div class="achievement-info">
                                    <h4>${achievement.title}</h4>
                                    <div class="achievement-progress">${achievement.progress}</div>
                                </div>
                                <div class="achievement-status ${achievement.status}">
                                    ${achievement.status === 'completed' ? 'Completed' : achievement.status === 'progress' ? achievement.progress : 'Not yet'}
                                </div>
                            </div>
                        `).join('')}

                        <h4 style="color: #1f2937; font-weight: 600; margin: 30px 0 15px 0;">Virtual Tours</h4>
                        ${tourAchievements.map(achievement => `
                            <div class="achievement-item">
                                <div class="achievement-info">
                                    <h4>${achievement.title}</h4>
                                    <div class="achievement-progress">${achievement.progress}</div>
                                </div>
                                <div class="achievement-status ${achievement.status}">
                                    ${achievement.status === 'completed' ? 'Completed' : achievement.status === 'progress' ? achievement.progress : 'Not yet'}
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="content-section">
                        <div class="section-title">
                            <i class="fas fa-user-cog"></i>
                            Account Information
                        </div>
                        <div class="section-subtitle">Your account details and preferences</div>
                        
                        <h4 style="color: #1f2937; font-weight: 600; margin: 20px 0 15px 0;">Personal Information</h4>
                        <div class="info-grid">
                            <div class="info-item">
                                <div class="info-label">Full Name:</div>
                                <div class="info-value">${currentUser.name}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Email:</div>
                                <div class="info-value">${currentUser.email}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Member Since:</div>
                                <div class="info-value">${new Date(currentUser.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>
                            </div>
                        </div>

                        <h4 style="color: #1f2937; font-weight: 600; margin: 30px 0 15px 0;">Activity Summary</h4>
                        <div class="info-grid">
                            <div class="activity-item">
                                <div class="activity-label">Plants Bookmarked:</div>
                                <div class="activity-value">${stats.bookmarkedPlants} of ${stats.totalPlants}</div>
                            </div>
                            <div class="activity-item">
                                <div class="activity-label">Tours Completed:</div>
                                <div class="activity-value">${stats.completedTours} of 4</div>
                            </div>
                            <div class="activity-item">
                                <div class="activity-label">Garden Progress:</div>
                                <div class="activity-value">${stats.gardenProgress}%</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

function showEditProfile() {
    if (!currentUser) return;

    const modalBody = document.getElementById('modalBody');
    if (!modalBody) return;

    modalBody.innerHTML = `
        <div class="profile-edit-modal" style="padding: 30px;">
            <div class="form-header" style="text-align: center; margin-bottom: 30px;">
                <i class="fas fa-user-edit" style="font-size: 2rem; color: #10b981; margin-bottom: 16px;"></i>
                <h2 style="color: #1f2937; margin-bottom: 8px;">Edit Profile</h2>
                <p style="color: #6b7280; font-size: 0.9rem;">Update your account information</p>
            </div>
            
            <form id="editProfileForm">
                <div class="edit-form-group">
                    <label for="editName">Full Name</label>
                    <input type="text" id="editName" value="${currentUser.name}" required>
                </div>
                
                <div class="edit-form-group">
                    <label for="editEmail">Email Address</label>
                    <input type="email" id="editEmail" value="${currentUser.email}" required>
                </div>
                
                <div class="edit-form-group">
                    <label for="editPassword">New Password (leave blank to keep current)</label>
                    <input type="password" id="editPassword" placeholder="Enter new password">
                </div>
                
                <div class="edit-form-group">
                    <label for="editConfirmPassword">Confirm New Password</label>
                    <input type="password" id="editConfirmPassword" placeholder="Confirm new password">
                </div>
                
                <div class="edit-actions">
                    <button type="button" class="edit-btn secondary" onclick="hideModal()">Cancel</button>
                    <button type="submit" class="edit-btn primary">Save Changes</button>
                </div>
            </form>
        </div>
    `;

    // Show modal
    const modal = document.getElementById('plantModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Handle form submission
    const editForm = document.getElementById('editProfileForm');
    if (editForm) {
        editForm.addEventListener('submit', handleProfileEdit);
    }
}

function handleProfileEdit(e) {
    e.preventDefault();
    
    const name = document.getElementById('editName').value.trim();
    const email = document.getElementById('editEmail').value.trim();
    const password = document.getElementById('editPassword').value;
    const confirmPassword = document.getElementById('editConfirmPassword').value;

    // Validation
    if (!name || name.length < 2) {
        alert('Please enter a valid full name');
        return;
    }

    if (!email || !validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }

    if (password && password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    // Check if email is already taken by another user
    const users = JSON.parse(localStorage.getItem('herbalGardenUsers') || '[]');
    const existingUser = users.find(u => u.email === email && u.id !== currentUser.id);
    
    if (existingUser) {
        alert('This email address is already in use by another account');
        return;
    }

    // Update user data
    const updatedUser = {
        ...currentUser,
        name,
        email,
        ...(password && { password })
    };

    // Update in localStorage
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = updatedUser;
        localStorage.setItem('herbalGardenUsers', JSON.stringify(users));
    }

    // Update current user
    currentUser = updatedUser;

    // Update UI
    if (userNameDisplay) {
        userNameDisplay.textContent = currentUser.name.split(' ')[0];
    }

    // Close modal and refresh profile
    hideModal();
    renderProfile();
    
    // Show success message
    setTimeout(() => {
        alert('Profile updated successfully!');
    }, 100);
}

// Update the existing showPage function to handle profile page
function showPageOriginal(pageId) {
    if (!isAuthenticated) return;

    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });

    // Show selected page
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.remove('hidden');
    }

    // Update navigation active state
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    const activeNav = document.querySelector(`[data-page="${pageId}"]`);
    if (activeNav) {
        activeNav.classList.add('active');
    }

    currentPage = pageId;

    // Render content based on page
    if (pageId === 'plant-gallery') {
        renderPlants();
    } else if (pageId === 'my-garden') {
        renderMyGarden();
    } else if (pageId === 'profile') {
        renderProfile();
    }
}

// Replace the original showPage function
window.showPage = showPageOriginal;

// Update the main app HTML to include profile page
function initializeProfilePage() {
    const mainElement = document.querySelector('.main');
    if (!mainElement) return;

    // Create profile page element if it doesn't exist
    let profilePage = document.getElementById('profile-page');
    if (!profilePage) {
        profilePage = document.createElement('div');
        profilePage.className = 'page hidden';
        profilePage.id = 'profile-page';
        mainElement.appendChild(profilePage);
    }
}

// Update the navigation to include profile link (if not already present)
function updateNavigationForProfile() {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    // Check if profile nav item already exists
    const existingProfileNav = nav.querySelector('[data-page="profile"]');
    if (!existingProfileNav) {
        const profileNavItem = document.createElement('a');
        profileNavItem.href = '#';
        profileNavItem.className = 'nav-item';
        profileNavItem.setAttribute('data-page', 'profile');
        profileNavItem.innerHTML = `<i class="fas fa-user"></i> Profile`;
        
        profileNavItem.addEventListener('click', function(e) {
            e.preventDefault();
            if (!isAuthenticated) return;
            showPage('profile');
        });

        nav.appendChild(profileNavItem);
    }
}

// Update the authenticateUser function to initialize profile page
function authenticateUserWithProfile(user) {
    isAuthenticated = true;
    currentUser = user;

    // Load user's garden from stored data
    myGarden = user.garden || [];

    // Update UI
    if (userNameDisplay) {
        userNameDisplay.textContent = user.name.split(' ')[0];
    }
    updateGardenCount();

    // Initialize profile page
    initializeProfilePage();
    updateNavigationForProfile();

    // Show main app
    if (authContainer) authContainer.style.display = 'none';
    if (mainApp) {
        mainApp.style.display = 'block';
        mainApp.classList.add('fade-in');
    }

    // Initialize main app
    renderPlants();
    showPage('plant-gallery');
}