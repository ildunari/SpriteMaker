"use client";

import { useEffect, useRef } from 'react';
import { Application, Sprite } from 'pixi.js';

export default function CanvasRoot({ imageData }: { imageData?: string }) {
	const ref = useRef<HTMLDivElement | null>(null);
	useEffect(() => {
		if (!ref.current) return;
		const app = new Application();
		let destroyed = false;
		(async () => {
			await app.init({ width: 256, height: 256, backgroundColor: 0xffffff });
			if (!ref.current || destroyed) return;
			ref.current.appendChild(app.canvas);
			if (imageData) {
				const spr = Sprite.from(`data:image/png;base64,${imageData}`);
				spr.scale.set(64, 64);
				app.stage.addChild(spr);
			}
		})();
		return () => {
			destroyed = true;
			app.destroy(true);
		};
	}, [imageData]);
	return <div ref={ref} />;
}
