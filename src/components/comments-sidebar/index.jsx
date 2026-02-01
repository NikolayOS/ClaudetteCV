import './index.scss';

const CommentsSidebar = (props) => {
	return (
		<div className="comments-sidebar">
			<h2 className="comment-header">Comments</h2>
			{props.comments.map((comment, index) => (
				<p key={index}>{comment}</p>
			))}
		</div>
	);
};

export default CommentsSidebar;
