import SectionPreHeader from '../section-pre-header';
import MainText from '../text';
import './index.scss';

const SectionList = (props) => {
	return (
		<div className="section-container">
			<div className="section-container__date">
				<MainText text={props.data || ''} />
			</div>
			<div className="section-list-container">
				<div
					className="section-list_top"
					style={
						props.otherText ? { display: 'flex', justifyContent: 'left', textAlign: 'left' } : {}
					}>
					<SectionPreHeader text={props.preHeader || ''} />
					<MainText text={props.otherText || ''} />
					<MainText text={props.location || ''} />
				</div>
				<h3 className="section-list__header">{props.title || ''}</h3>
				<ul className="section-list">
					{props.items
						? [...props.items].map((item, index) => (
								<li key={index}>
									<MainText text={item || ''} />
								</li>
							))
						: null}
				</ul>
			</div>
		</div>
	);
};

export default SectionList;
