import type { ArticleObject } from "@/types";
import Article from "../article/Article";
import styles from "./articles.module.css";

type ArticlesProps = {
	articles: ArticleObject[];
};

export default function Articles({ articles }: ArticlesProps) {
	return (
		<section className={styles.articles}>
			<h2>Άρθρα</h2>
			<ul>
				{articles.toReversed().map((article, index) => (
					<Article key={article.link} article={article} featured={index === 0} />
				))}
			</ul>
		</section>
	);
}
