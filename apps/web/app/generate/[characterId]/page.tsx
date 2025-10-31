"use client";

import { useState } from 'react';

export default function GeneratePage({ params }: { params: { characterId: string } }) {
	const [jobId, setJobId] = useState<string | undefined>();
	const [candidates, setCandidates] = useState<any[]>([]);
	const [loading, setLoading] = useState(false);
	const [selected, setSelected] = useState<number | undefined>();

	async function generate() {
		setLoading(true);
		setSelected(undefined);
		setCandidates([]);
		const res = await fetch('http://localhost:3001/api/generate/frame', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ characterId: params.characterId, anim: 'idle', direction: 'N', frameIndex: 0 }),
		});
		const j = await res.json();
		setJobId(j.jobId);
		await poll(j.jobId);
		setLoading(false);
	}

	async function poll(id: string) {
		const res = await fetch(`http://localhost:3001/api/jobs/${id}`);
		const j = await res.json();
		setCandidates(j.outputs || []);
	}

	async function choose(index: number) {
		setSelected(index);
		await fetch('http://localhost:3001/api/generate/select', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ jobId, index }),
		});
	}

	return (
		<main style={{ padding: 24 }}>
			<h2>Generate Candidates</h2>
			<button onClick={generate} disabled={loading}>
				{loading ? 'Generating…' : 'Generate 5'}
			</button>
			{jobId ? <p>Job: {jobId}</p> : null}
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 120px)', gap: 12, marginTop: 16 }}>
				{candidates.map((c, i) => (
					<div key={c.id} style={{ border: selected === i ? '2px solid #0af' : '1px solid #ccc', padding: 6 }}>
						<img
							src={`data:image/png;base64,${c.imageData}`}
							alt={c.id}
							width={96}
							height={96}
							style={{ imageRendering: 'pixelated', background: '#f0f0f0' }}
						/>
						<div style={{ fontSize: 12, marginTop: 4 }}>score: {c.score}</div>
						<button onClick={() => choose(i)} style={{ marginTop: 6 }}>
							Pick
						</button>
					</div>
				))}
			</div>
		</main>
	);
}
