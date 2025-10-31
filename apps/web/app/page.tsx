import Link from 'next/link';

export default function Page() {
	return (
		<main style={{ padding: 24 }}>
			<h1>SpriteStudio</h1>
			<nav>
				<ul>
					<li>
						<Link href="/projects">Projects</Link>
					</li>
				</ul>
			</nav>
		</main>
	);
}
