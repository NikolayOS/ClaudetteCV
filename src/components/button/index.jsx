import './index.scss';

const BTN = (props) => {
	return (
		<button className="BTN" onClick={() => props.setModalClose('block')}>
			Review
		</button>
	);
};

export default BTN;
