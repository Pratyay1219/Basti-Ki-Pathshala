import { motion } from "framer-motion";

const cardData = [
    {
        title: "EDUCATION",
        description: "We provide quality education to children in underserved communities, breaking barriers and creating opportunities for learning.",
        src: "../images/pet-adopt.gif",
    },
    {
        title: "SUPPORT",
        description: "We provide school supplies, learning materials, and educational resources to children who need them most.",
        src: "../images/cat-release.gif",
    },
    {
        title: "LEARNING CENTERS",
        description: "We establish and maintain educational facilities in slum areas to ensure children have access to quality learning environments.",
        src: "../images/health.gif",
    },
    {
        title: "AWARENESS",
        description: "We raise awareness on the importance of education and advocate for children's right to learn and grow.",
        src: "../images/awareness.gif",
    },
];


export default function FeaturesCard() {
    return (
        <div className="row card-container">
            {cardData.map((card, index) => (
                <div key={index} className="col-xl-3 col-lg-6 col-md-6 col-sm-12 col-12 card-content">
                    <div className="card-header">
                        <img src={card.src} alt={card.title} />
                        <h3 className="text-lg">{card.title}</h3>
                    </div>
                    <div className="card-body">
                        <p className="text-sm">{card.description}</p>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.1, backgroundColor: "transparent", color: "#00c2cb", fontWeight: "bold" }}
                        whileTap={{ scale: 0.9 }}
                        className="card-button transition mt-4"
                        >
                        <span>LEARN MORE &gt;&gt;</span>
                    </motion.button>
                </div>

            ))}
        </div>
    );
}

