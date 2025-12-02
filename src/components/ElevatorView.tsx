import { Box, Text } from 'theme-ui';
import type { Elevator } from '../elevator/types';
import type { JSX } from 'react';

const ElevatorView = ({ elevator }: { elevator: Elevator }): JSX.Element => {
	const floorHeight = 60;
	const bottom = (elevator.currentFloor - 1) * floorHeight;

	return (
		<Box
			sx={{
				position: 'absolute',
				left: `${elevator.id * 48 + 8}px`,
				bottom: `${bottom}px`,
				width: '40px',
				height: `${floorHeight - 8}px`,
				transition: 'bottom 0.55s linear',
				bg: elevator.moving ? '#d4d7dbff' : 'muted',
				color: '#3A6EA5',
				borderRadius: 2,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				boxShadow: '0 2px 6px rgba(39, 98, 180, 0.2)',
			}}
			aria-label={`Elevator ${elevator.id}`}
		>
			<Text sx={{ fontSize: 1 }}>{elevator.currentFloor}</Text>
		</Box>
	);
};

export default ElevatorView;
