import Header from "@/components/header/Header";
import styles from "./software-dev.module.css";
import Footer from "@/components/footer/Footer";
import MainHero from "@/components/main-hero/MainHero";
import Features from "@/components/features/Features";
import imageSoftDev from "../../public/images/software-dev-cosmic.webp";
import { LuCodeXml, LuBox, LuUsers, LuZap, LuSquareTerminal, LuGitBranch } from "react-icons/lu";
import Projects from "@/components/projects/Projects";
import imageNPMVulnScanner from "../../public/images/npm_vulnerability_scanner.webp";
import imagePassagePin from "../../public/images/passagepin.webp";
import imageSiteglass from "../../public/images/siteglass.webp";
import imageMetalmark from "../../public/images/metalmark_visualiser.webp";
import type { Metadata } from "next";
import type { FeatureObject, ImageObject, ProjectObject } from "@/types";

export const metadata: Metadata = {
	title: "NovaConstant — NickChachlioutis | Ανάπτυξη Λογισμικού",
	openGraph: {
		title: "NovaConstant — NickChachlioutis | Ανάπτυξη Λογισμικού",
		description:
			"Ανάπτυξη ιστοσελίδων για τον 21ο αιώνα. Υψηλού επιπέδου διαδικτυακές υπηρεσίες προσαρμοσμένες στις ανάγκες και το brand σας.",
		url: "https://www.nickchachlioutis.gr/software-dev",
		siteName: "NovaConstant — NickChachlioutis",
		images: [
			{
				url: "/images/nickchachlioutis.png",
				width: 1200,
				height: 630,
			},
		],
		locale: "el_GR",
		type: "website",
	},
	alternates: {
		canonical: "https://www.nickchachlioutis.gr/software-dev",
	},
};

const image: ImageObject = {
	src: imageSoftDev,
	alt: "A software system in space.",
	width: 900,
	height: 675,
};

const features: FeatureObject[] = [
	{
		title: "Σύγχρονο Stack",
		subtitle: "TypeScript, React, Next.js, Go, Python κ.α.",
		icon: <LuCodeXml className={styles.icon} />,
	},
	{
		title: "Καθαρός Κώδικας",
		subtitle: "Βέλτιστες πρακτικές κι αρχές SOLID",
		icon: <LuBox className={styles.icon} />,
	},
	{
		title: "Υψηλές Αποδόσεις",
		subtitle: "Ταχύτητα, επεκτασιμότητα, ασφάλεια",
		icon: <LuZap className={styles.icon} />,
	},
	{
		title: "Ομαδικότητα",
		subtitle: "Άμεση επικοινωνία κι αξιοπιστία",
		icon: <LuUsers className={styles.icon} />,
	},
	{
		title: "Χειρισμός Linux",
		subtitle: "Μόνιμος κάτοικος του terminal",
		icon: <LuSquareTerminal className={styles.icon} />,
	},
	{
		title: "Χειρισμός Git",
		subtitle: "Έλεγχος πηγαίου κώδικα",
		icon: <LuGitBranch className={styles.icon} />,
	},
];

const projects: ProjectObject[] = [
	{
		title: "Metalmark",
		description: "Developer tool στο npm για static analysis και counterfactual refactoring κώδικα TypeScript.",
		code: "https://github.com/NickChach/metalmark",
		website: "https://www.npmjs.com/package/metalmark",
		imgSrc: imageMetalmark,
		imgAlt: "Εικόνα από το visualiser του Metalmark.",
	},
	{
		title: "PassagePin",
		description: "Desktop app για semantic search αρχείων PDF με χρήση embedding μοντέλου τεχνητής νοημοσύνης.",
		code: "https://github.com/NickChach/passagepin",
		website: "https://www.passagepin.com/",
		imgSrc: imagePassagePin,
		imgAlt: "Εικόνα του PassagePin desktop app.",
	},
	{
		title: "Siteglass",
		description: "Διαδικτυακή εφαρμογή που ελέγχει WordPress ιστότοπους για σημάδια χακαρίσματος SEO poisoning.",
		code: "https://github.com/NickChach/siteglass",
		website: "https://siteglass-psi.vercel.app/",
		imgSrc: imageSiteglass,
		imgAlt: "Εικόνα του ιστότοπου Siteglass",
	},
	{
		title: "NPM Vulnerability Scanner",
		description: "Διαδικτυακή εφαρμογή που σαρώνει αρχεία package-lock.json για γνωστά vulnerabilities.",
		code: "https://github.com/NickChach/NPM-Vulnerability-Scanner",
		website: "https://npm-vulnerability-scanner.vercel.app",
		imgSrc: imageNPMVulnScanner,
		imgAlt: "Εικόνα του ιστότοπου NPM Vulnerability Scanner.",
	},
];

export default function SoftwareDevPage() {
	return (
		<div className={styles.container}>
			<Header />
			<main>
				<MainHero
					tag="ΓΙΑ ΕΤΑΙΡΕΙΕΣ ΛΟΓΙΣΜΙΚΟΥ"
					title={
						<>
							Full-stack developer με έμφαση στο <em className={styles.highlighted}>αποτέλεσμα</em>
						</>
					}
					subtitle="Εξειδίκευση σε Next.js και Go, εστίαση στην απόδοση και την αρχιτεκτονική."
					image={image}
				/>
				<Features features={features} />
				<Projects projects={projects} />
			</main>
			<Footer />
		</div>
	);
}
