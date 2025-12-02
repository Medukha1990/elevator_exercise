import { Box } from 'theme-ui';
import useElevators from '../elevator/useElevators';
import ElevatorView from './ElevatorView';
import FloorButton from './FloorButton';

const Building = ({
	floors,
	elevatorsCount,
}: {
	floors: number;
	elevatorsCount: number;
}) => {
	const { elevators, callElevator } = useElevators({
		floors,
		elevatorCount: elevatorsCount,
	});

	const floorNumbers = Array.from({ length: floors }, (_, i) => floors - i);

	return (
		<Box
			sx={{
				display: 'grid',
				gridTemplateColumns: ['1fr', '200px 1fr'],
				gap: 3,
				alignItems: 'start',
			}}
		>
			<Box
				sx={{
					position: 'relative',
					height: floors * 60 + 'px',
					border: '1px solid',
					borderColor: 'muted',
					overflow: 'hidden',
					bg: 'background',
				}}
			>
				{elevators.map((el) => (
					<ElevatorView key={el.id} elevator={el} />
				))}
			</Box>

			<Box>
				{floorNumbers.map((f) => (
					<Box
						key={f}
						sx={{
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'space-between',
							height: '60px',
							borderBottom: '1px solid',
							borderColor: 'muted',
							px: 2,
						}}
					>
						<Box>{f}</Box>
						<FloorButton floor={f} onCall={() => callElevator(f)} />
					</Box>
				))}
			</Box>
		</Box>
	);
};

export default Building;
