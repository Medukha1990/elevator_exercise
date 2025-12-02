import { useState } from 'react';

export type Settings = {
	buildings: number;
	floors: number;
	elevators: number;
};

const useSettings = (
	initial: Settings = {
		buildings: 1,
		floors: 5,
		elevators: 2,
	},
) => {
	const [settings, setSettings] = useState<Settings>(initial);

	const updateSettings = (newSettings: Partial<Settings>) => {
		setSettings((prev) => ({ ...prev, ...newSettings }));
	};

	return { settings, updateSettings };
};

export default useSettings;
