import { Button } from 'theme-ui';
import { useTranslation } from 'react-i18next';

const FloorButton = ({
	floor,
	onCall,
}: {
	floor: number;
	onCall: () => void;
}) => {
	const { t } = useTranslation();
	return (
		<Button
			onClick={onCall}
			sx={{
				minWidth: 140,
				px: 3,
				py: 2,
				borderRadius: '10px',
				fontWeight: 600,
				fontSize: 1,
				cursor: 'pointer',
				color: 'white',
				bg: '#3A6EA5',
				border: 'none',
				transition: 'all 0.2s ease',

				'&:hover': {
					bg: '#2E5A87',
					boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
					transform: 'translateY(-2px)',
				},
				'&:active': {
					bg: '#26496E',
					transform: 'translateY(0px)',
					boxShadow: 'none',
				},
			}}
		>
			{t('call_elevator')} {floor}
		</Button>
	);
};

export default FloorButton;
