import { useState } from 'react';
import './index.scss';

const Modal = (props) => {
	const [comment, setComment] = useState('');
	return (
		<div className="modal" style={{ display: props.modalClose }}>
			<h2>Enter your comment</h2>
			<textarea
				name="modal"
				id="1"
				value={comment}
				onChange={(e) => setComment(e.target.value)}></textarea>
			<button
				onClick={() => {
					props.setComments([...props.comments, comment]);
					props.setModalClose('none');
					setComment('');
				}}>
				Add comment
			</button>
		</div>
	);
};

export default Modal;
