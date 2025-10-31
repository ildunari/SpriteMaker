export const metadata = { title: 'SpriteStudio', description: 'Sprite generator' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
