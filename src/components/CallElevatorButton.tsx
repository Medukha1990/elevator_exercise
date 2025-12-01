import type { JSX } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'theme-ui';

const CallElevatorButton = (): JSX.Element => {
	const { t } = useTranslation();
	return (
		<Button sx={{ bg: 'black', color: 'background' }}>
			{t('call_elevator')}
		</Button>
	);
};

export default CallElevatorButton;
