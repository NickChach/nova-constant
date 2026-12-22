import type { BulletPointObject } from "@/types";
import styles from "./bullet-point.module.css";

export type BulletPointProps = BulletPointObject & {
	variant: "statement" | "spotlight" | "detail";
};

export default function BulletPoint({ title, content, variant }: BulletPointProps) {
	return (
		<section className={styles[variant]}>
			<h2>{title}</h2>
			<p>{content}</p>
		</section>
	);
}
