import { useEffect, useState } from 'react';
import './App.css';

import CommentsSidebar from './components/comments-sidebar';
import CvContainer from './components/cv-container';
import Modal from './components/modal';

function App() {
	const [comments, setComments] = useState(() => {
		return JSON.parse(localStorage.getItem('comments')) || [];
	});
	const [modalClose, setModalClose] = useState('none');
	useEffect(() => {
		localStorage.setItem('comments', JSON.stringify(comments));
	}, [comments]);
	return (
		<div className="app">
			<CvContainer setModalClose={setModalClose} />
			<CommentsSidebar comments={comments} />
			<Modal
				comments={comments}
				setComments={setComments}
				modalClose={modalClose}
				setModalClose={setModalClose}
			/>
		</div>
	);
}

export default App;
