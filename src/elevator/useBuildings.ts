import { useState } from 'react';
import useElevators from './useElevators';

export type BuildingsConfig = {
	buildings: number;
	floors: number;
	elevators: number;
};

export default function useBuildings(config: BuildingsConfig) {
	const { buildings, floors, elevators } = config;

	const [controllers] = useState(() =>
		Array.from({ length: buildings }).map(() =>
			useElevators({ floors, elevatorCount: elevators }),
		),
	);

	return controllers;
}
