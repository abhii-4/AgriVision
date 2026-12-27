
const diseaseInfo = {

    "Aphid Infestation": {
        description: "Aphids are small sap-sucking insects that weaken plants.",
        symptoms: ["Curling leaves", "Yellowing leaves", "Sticky honeydew on leaves"],
        causes: ["Aphid population growth", "Favourable warm conditions"],
        prevention: ["Monitor plants regularly", "Encourage natural predators", "Remove heavily infested plant parts"]
    },

    "BPH (Brown Planthopper)": {
        description: "Brown planthoppers are insects that damage rice plants by sucking plant sap.",
        symptoms: ["Yellowing plants", "Drying patches", "Hopperburn"],
        causes: ["Brown planthopper infestation", "Excessive nitrogen application"],
        prevention: ["Monitor rice fields", "Avoid excessive nitrogen", "Conserve natural predators"]
    },

    "Bacterial Leaf Blight": {
        description: "A bacterial disease that affects rice leaves.",
        symptoms: ["Yellowing leaf edges", "Water-soaked lesions", "Drying of leaves"],
        causes: ["Xanthomonas oryzae bacteria", "Infected planting material", "Favourable wet conditions"],
        prevention: ["Use healthy seeds", "Grow resistant varieties", "Maintain field sanitation"]
    },

    "Bacterial Wilt": {
        description: "A bacterial disease that causes plants to wilt.",
        symptoms: ["Sudden wilting", "Yellowing leaves", "Brown vascular tissue"],
        causes: ["Soil-borne bacterial infection", "Contaminated soil or water"],
        prevention: ["Use healthy planting material", "Practice crop rotation", "Remove infected plants"]
    },

    "Blast": {
        description: "A fungal disease commonly affecting rice.",
        symptoms: ["Diamond-shaped leaf lesions", "Brown leaf spots", "Neck infection"],
        causes: ["Magnaporthe oryzae fungus", "High humidity", "Favourable wet conditions"],
        prevention: ["Grow resistant varieties", "Avoid excessive nitrogen", "Monitor crops regularly"]
    },

    "Brown Spot": {
        description: "A fungal disease that produces brown spots on leaves.",
        symptoms: ["Circular brown spots", "Yellow leaf areas", "Premature leaf drying"],
        causes: ["Bipolaris oryzae fungus", "Poor crop nutrition", "Favourable humidity"],
        prevention: ["Use healthy seeds", "Maintain balanced nutrition", "Remove infected crop residues"]
    },

    "Common Rust": {
        description: "A fungal disease commonly affecting maize.",
        symptoms: ["Small reddish-brown pustules", "Rust-coloured leaf spots"],
        causes: ["Puccinia sorghi fungus", "Favourable environmental conditions"],
        prevention: ["Grow resistant varieties", "Monitor leaves", "Manage infected crop residues"]
    },

    "Early Blight": {
        description: "A fungal disease commonly affecting potato and tomato.",
        symptoms: ["Brown concentric leaf spots", "Yellowing leaves", "Premature leaf drop"],
        causes: ["Alternaria species", "Favourable warm and humid conditions"],
        prevention: ["Practice crop rotation", "Remove infected residues", "Avoid prolonged leaf wetness"]
    },

    "Fall Armyworm Infestation": {
        description: "A destructive caterpillar pest that commonly attacks maize.",
        symptoms: ["Holes in leaves", "Window-pane feeding damage", "Damage inside the whorl"],
        causes: ["Fall armyworm larvae feeding on plants"],
        prevention: ["Scout fields regularly", "Use integrated pest management", "Conserve natural enemies"]
    },

    "Fruit Borer Infestation": {
        description: "Caterpillar pests that bore into fruits and damage crops.",
        symptoms: ["Holes in fruits", "Frass near entry holes", "Damaged or rotting fruits"],
        causes: ["Fruit-boring insect larvae"],
        prevention: ["Remove damaged fruits", "Monitor with appropriate traps", "Use integrated pest management"]
    },

    "Grassy Shoot Disease": {
        description: "A serious sugarcane disease associated with phytoplasma infection.",
        symptoms: ["Excessive grass-like shoots", "Narrow pale leaves", "Poor cane growth"],
        causes: ["Phytoplasma infection", "Infected planting material"],
        prevention: ["Use healthy seed cane", "Remove infected clumps", "Grow resistant varieties where available"]
    },

    "Healthy": {
        description: "The model classifies the crop as showing no recognized disease category.",
        symptoms: ["No recognized disease symptoms reported by the model"],
        causes: ["No matching disease pattern detected"],
        prevention: ["Continue regular crop monitoring", "Maintain balanced nutrition", "Use healthy planting material"]
    },

    "Late Blight": {
        description: "A destructive disease commonly affecting potato and tomato.",
        symptoms: ["Water-soaked leaf lesions", "Dark brown patches", "White fungal growth under leaves in humid conditions"],
        causes: ["Phytophthora infestans", "Cool and wet conditions"],
        prevention: ["Use healthy seed tubers", "Grow resistant varieties", "Remove infected plants and residues"]
    },

    "Leaf Curl Virus": {
        description: "A viral disease that commonly affects tomato and other crops.",
        symptoms: ["Upward or downward leaf curling", "Yellowing", "Stunted growth"],
        causes: ["Plant virus infection", "Whitefly transmission in common tomato leaf curl diseases"],
        prevention: ["Use healthy seedlings", "Monitor whiteflies", "Remove infected plants"]
    },

    "Leaf Roller Infestation": {
        description: "Leaf-rolling caterpillars feed inside folded leaves.",
        symptoms: ["Rolled leaves", "Scraped leaf surfaces", "Reduced green leaf area"],
        causes: ["Leaf roller insect larvae"],
        prevention: ["Inspect rolled leaves", "Conserve natural predators", "Use integrated pest management"]
    },

    "Leaf Rust": {
        description: "A fungal disease that commonly affects wheat.",
        symptoms: ["Orange-brown pustules", "Rust-coloured spots", "Reduced leaf health"],
        causes: ["Puccinia triticina fungus"],
        prevention: ["Grow resistant varieties", "Monitor crops", "Manage volunteer wheat plants"]
    },

    "Maize Lethal Necrosis": {
        description: "A serious viral disease affecting maize.",
        symptoms: ["Leaf chlorosis", "Necrotic leaf tissue", "Stunted plants"],
        causes: ["Combined infection by maize viruses"],
        prevention: ["Use certified healthy seeds", "Control insect vectors", "Remove infected plants"]
    },

    "Mosaic Virus": {
        description: "A viral disease producing mosaic patterns on plant leaves.",
        symptoms: ["Light and dark green patches", "Leaf distortion", "Stunted growth"],
        causes: ["Plant virus infection", "Transmission by insect vectors or infected planting material"],
        prevention: ["Use healthy seeds or planting material", "Control insect vectors", "Remove infected plants"]
    },

    "Northern Leaf Blight": {
        description: "A fungal disease that commonly affects maize.",
        symptoms: ["Long cigar-shaped leaf lesions", "Grey-green or brown lesions", "Premature leaf drying"],
        causes: ["Exserohilum turcicum fungus"],
        prevention: ["Grow resistant varieties", "Practice crop rotation", "Manage infected crop residues"]
    },

    "Powdery Mildew": {
        description: "A fungal disease that produces powder-like growth on leaves.",
        symptoms: ["White powdery patches", "Leaf yellowing", "Leaf distortion"],
        causes: ["Powdery mildew fungi", "Favourable humidity and crop conditions"],
        prevention: ["Provide suitable plant spacing", "Monitor leaves", "Grow resistant varieties"]
    },

    "Red Rot": {
        description: "A destructive fungal disease of sugarcane.",
        symptoms: ["Red internal tissue", "White patches across red tissue", "Cane deterioration"],
        causes: ["Colletotrichum falcatum fungus"],
        prevention: ["Use healthy seed cane", "Grow resistant varieties", "Remove infected clumps"]
    },

    "Rice Bug Infestation": {
        description: "Rice bugs feed on developing rice grains.",
        symptoms: ["Damaged grains", "Partially filled grains", "Discoloured grains"],
        causes: ["Rice bug insect feeding"],
        prevention: ["Monitor fields during grain development", "Manage surrounding weeds", "Use integrated pest management"]
    },

    "Sheath Blight": {
        description: "A fungal disease that affects the leaf sheaths of rice.",
        symptoms: ["Oval greenish-grey lesions", "Lesions near the waterline", "Spread to upper sheaths"],
        causes: ["Rhizoctonia solani fungus", "Dense crop canopy and favourable humidity"],
        prevention: ["Avoid excessive nitrogen", "Maintain suitable plant spacing", "Manage infected residues"]
    },

    "Sheath Rot": {
        description: "A disease affecting the upper leaf sheath and developing rice panicle.",
        symptoms: ["Brown lesions on the upper sheath", "Discoloured panicles", "Poor grain filling"],
        causes: ["Sarocladium oryzae fungus", "Infection favoured by crop injury and humid conditions"],
        prevention: ["Use healthy seeds", "Manage crop pests", "Remove infected residues"]
    },

    "Smut": {
        description: "A group of fungal diseases that produce dark spore masses on plant parts.",
        symptoms: ["Black powdery spores", "Dark fungal structures", "Distorted plant parts"],
        causes: ["Smut-causing fungi"],
        prevention: ["Use disease-free seeds", "Grow resistant varieties", "Remove infected plants"]
    },

    "Stalk Rot": {
        description: "A disease complex that causes decay and weakening of crop stalks.",
        symptoms: ["Soft or discoloured stalk tissue", "Premature drying", "Lodging"],
        causes: ["Fungal pathogens", "Plant stress and favourable environmental conditions"],
        prevention: ["Maintain balanced crop nutrition", "Practice crop rotation", "Manage crop residues"]
    },

    "Stem Borer Infestation": {
        description: "Stem borer larvae tunnel into crop stems and damage internal tissues.",
        symptoms: ["Dead hearts", "White ears in rice", "Holes in stems"],
        causes: ["Stem borer insect larvae"],
        prevention: ["Monitor crops regularly", "Remove affected plant parts", "Use integrated pest management"]
    },

    "Stem Rust": {
        description: "A fungal disease that commonly affects wheat stems and leaves.",
        symptoms: ["Reddish-brown pustules", "Stem lesions", "Premature drying"],
        causes: ["Puccinia graminis fungus"],
        prevention: ["Grow resistant varieties", "Monitor crops", "Remove volunteer wheat plants"]
    },

    "Top Borer Infestation": {
        description: "A sugarcane pest whose larvae damage the growing point.",
        symptoms: ["Dead heart", "Bunchy top appearance", "Damaged central shoots"],
        causes: ["Top borer insect larvae"],
        prevention: ["Inspect growing shoots", "Remove affected shoots where appropriate", "Use integrated pest management"]
    },

    "Wheat Blast": {
        description: "A serious fungal disease affecting wheat heads and sometimes leaves.",
        symptoms: ["Bleached spikelets", "Partially white heads", "Poor grain development"],
        causes: ["Magnaporthe oryzae pathotype Triticum"],
        prevention: ["Use resistant varieties where available", "Use healthy seed", "Monitor crops during heading"]
    },

    "Wilt Disease": {
        description: "A general disease category associated with plant wilting.",
        symptoms: ["Drooping leaves", "Yellowing", "Vascular discolouration in some diseases"],
        causes: ["Different fungal or bacterial pathogens depending on the crop"],
        prevention: ["Use healthy planting material", "Practice crop rotation", "Remove infected plants"]
    },

    "Leaf Mold": {
        description: "A fungal disease that commonly affects tomato leaves.",
        symptoms: ["Yellow patches on upper leaf surfaces", "Olive-green fungal growth underneath leaves", "Leaf drying"],
        causes: ["Passalora fulva fungus", "High humidity and poor air circulation"],
        prevention: ["Improve air circulation", "Avoid excessive leaf wetness", "Remove infected leaves"]
    },

    "Bacterial Spot": {
        description: "A bacterial disease that causes spots on pepper and tomato leaves.",
        symptoms: ["Small dark leaf spots", "Yellowing around lesions", "Leaf damage"],
        causes: ["Xanthomonas bacteria", "Warm and humid conditions"],
        prevention: ["Use healthy seeds", "Avoid overhead watering", "Remove infected plant debris"]
    },

    "Septoria Leaf Spot": {
        description: "A fungal disease that causes small spots on tomato leaves.",
        symptoms: ["Small circular spots", "Dark margins around spots", "Yellowing and drying leaves"],
        causes: ["Septoria lycopersici fungus", "Wet foliage and humid conditions"],
        prevention: ["Remove infected leaves", "Avoid overhead watering", "Practice crop rotation"]
    },

    "Spider Mites Infestation": {
        description: "Spider mites are tiny pests that feed on plant cells.",
        symptoms: ["Fine yellow or white speckles", "Leaf bronzing", "Fine webbing under leaves"],
        causes: ["Spider mite infestation", "Hot and dry conditions"],
        prevention: ["Inspect the undersides of leaves", "Maintain appropriate plant moisture", "Use integrated pest management"]
    },

    "Target Spot": {
        description: "A fungal disease that produces target-like lesions on tomato leaves.",
        symptoms: ["Circular brown lesions", "Concentric rings", "Yellowing leaves"],
        causes: ["Corynespora cassiicola fungus", "Warm and humid conditions"],
        prevention: ["Improve air circulation", "Remove infected plant debris", "Avoid prolonged leaf wetness"]
    }

};

const cnnDiseaseMapping = {
    "Pepper__bell___Bacterial_spot": "Bacterial Spot",
    "Pepper__bell___healthy": "Healthy",
    "Potato___Early_blight": "Early Blight",
    "Potato___Late_blight": "Late Blight",
    "Potato___healthy": "Healthy",
    "Tomato_Bacterial_spot": "Bacterial Spot",
    "Tomato_Early_blight": "Early Blight",
    "Tomato_Late_blight": "Late Blight",
    "Tomato_Leaf_Mold": "Leaf Mold",
    "Tomato_Septoria_leaf_spot": "Septoria Leaf Spot",
    "Tomato_Spider_mites_Two_spotted_spider_mite": "Spider Mites Infestation",
    "Tomato__Target_Spot": "Target Spot",
    "Tomato__Tomato_YellowLeaf__Curl_Virus": "Leaf Curl Virus",
    "Tomato__Tomato_mosaic_virus": "Mosaic Virus",
    "Tomato_healthy": "Healthy"
};
