import { useEffect, useState } from 'react';
import type { Elevator } from './types';

const TICK_MS = 600;

const useElevators = ({
	elevatorCount,
}: {
	floors: number;
	elevatorCount: number;
}) => {
	const [elevators, setElevators] = useState<Elevator[]>(
		Array.from({ length: elevatorCount }).map((_, i) => ({
			id: i,
			currentFloor: 1,
			queue: [],
			moving: false,
		})),
	);

	useEffect(() => {
		setElevators((prev) => {
			if (elevatorCount === prev.length) return prev;

			if (elevatorCount > prev.length) {
				const additions = Array.from({
					length: elevatorCount - prev.length,
				}).map((_, i) => ({
					id: prev.length + i,
					currentFloor: 1,
					queue: [],
					moving: false,
				}));
				return [...prev, ...additions];
			} else {
				return prev.slice(0, elevatorCount);
			}
		});
	}, [elevatorCount]);

	const estimateETA = (e: Elevator, requestedFloor: number) => {
		let pos = e.currentFloor;
		const q = [...e.queue];
		let total = 0;

		if (q.length === 0) return Math.abs(pos - requestedFloor);

		for (const stop of q) {
			total += Math.abs(pos - stop);
			pos = stop;
		}

		return total + Math.abs(pos - requestedFloor);
	};

	const callElevator = (floor: number) => {
		setElevators((prev) => {
			let bestIdx = 0;
			let bestEta = Infinity;

			prev.forEach((el, idx) => {
				const eta = estimateETA(el, floor);
				if (eta < bestEta) {
					bestEta = eta;
					bestIdx = idx;
				}
			});

			const alreadyCalled = prev.some(
				(el) => el.queue.includes(floor) || el.currentFloor === floor,
			);
			if (alreadyCalled) return prev;

			return prev.map((el, idx) =>
				idx === bestIdx
					? { ...el, queue: [...el.queue, floor], moving: true }
					: el,
			);
		});
	};

	useEffect(() => {
		const timer = setInterval(() => {
			setElevators((prev) =>
				prev.map((el) => {
					if (el.queue.length === 0) return { ...el, moving: false };

					const target = el.queue[0];
					if (el.currentFloor === target) {
						return {
							...el,
							queue: el.queue.slice(1),
							moving: el.queue.length > 1,
						};
					}

					const dir = target > el.currentFloor ? 1 : -1;
					return {
						...el,
						currentFloor: el.currentFloor + dir,
						moving: true,
					};
				}),
			);
		}, TICK_MS);

		return () => clearInterval(timer);
	}, []);

	return {
		elevators,
		callElevator,
	};
};

export default useElevators;
