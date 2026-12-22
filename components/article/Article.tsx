import Image from "next/image";
import Link from "next/link";
import type { ArticleObject } from "@/types";
import styles from "./article.module.css";

type ArticleProps = {
	article: ArticleObject;
	featured: boolean;
};

export default function Article({ article, featured }: ArticleProps) {
	return (
		<li className={featured ? styles.featured : styles.article}>
			<h3>
				<Link href={article.link}>
					{featured && <Image src={article.image.src} alt={article.image.alt} sizes="(max-width: 48rem) 100vw, 46vw" />}
					<span>{article.title}</span>
				</Link>
			</h3>
		</li>
	);
}
