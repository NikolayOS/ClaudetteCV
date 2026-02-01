import BTN from '../button';
import MainHeader from '../main-header';
import SectionHeader from '../section-header';
import SectionList from '../section-list';
import MainText from '../text';
import './index.scss';

const CvContainer = (props) => {
	return (
		<div className="cv-container">
			<MainHeader text="Claudette Lening" />
			<div className="cv-contacts">
				<MainText text="CareerOS Academy - Barcelona, Spain | claudette.lening@cosacademy.edu |" />
				{/* <MainText text="claudette.lening@cosacademy.edu |" /> */}
				<MainText text="+34 612 345 678 | linkedin.com/in/claudette-lening" />
				{/* <MainText text="linkedin.com/in/claudette-lening" /> */}
			</div>
			<SectionHeader text="RELEVANT EXPERIENCE" />
			<SectionList
				items={[
					'Oversaw scheduling, documentation, and progress tracking for internal IT infrastructure upgrades.',
					'Worked alongside security analysts to identify workflow bottlenecks and recommend process improvements.',
					'Assisted in communication between vendors and reviewed contracts for third-party software providers.',
				]}
				data={'10.24 02.25'}
				preHeader={'CyberFort Solutions'}
				location={'Barcelona, Spain'}
				title={'Project Coordinator'}
			/>
			<SectionList
				items={[
					'Coordinated deadlines and deliverables for a cross-functional team handling client advertising campaigns.',
					'Curated internal status reports summarizing campaign metrics, budget usage, and upcoming project milestones.',
					'Developed foundational practices in agile project management tools and team collaboration platforms.',
				]}
				data={'05.24 08.24'}
				preHeader={'BrightWave Digital'}
				location={'Barcelona, Spain'}
				title={'Summer Project Management Intern'}
			/>
			<SectionList
				items={[
					'Streamlined project documentation and meeting records to support efficient product launch execution.',
					'Engaged in client update calls, providing project status recaps and next-step outlines.',
					'Prepared post-project reviews that uncovered a 15% increase in team efficiency opportunities and documented best practices',
				]}
				data={'06.23 08.23'}
				preHeader={'DeltaNova Technologies'}
				location={'Madrid, Spain'}
				title={'Summer Business Operations Intern'}
			/>
			<SectionHeader text="EDUCATION" />
			<SectionList
				items={[
					'Engaged in comprehensive coursework on Agile methodologies, risk management, and stakeholder analysis; led a capstone project simulating a cross-functional product launch.',
				]}
				data={'09.23 05.24'}
				preHeader={'CareerOS Academy'}
				location={'Barcelona, Spain'}
				title={'MSc in Project Management'}
			/>
			<SectionList
				items={[
					'Completed coursework in corporate finance, marketing strategy, and organizational behavior; collaborated on a consulting project for a local startup to optimize operations.',
				]}
				data={'09.19 05.22'}
				preHeader={'CareerOS Academy'}
				location={'Barcelona, Spain'}
				title={'BA in Business Administration'}
			/>
			<SectionHeader text="EXTRACURRICULAR & AWARDS" />
			<SectionList
				items={[
					'Engaged in comprehensive coursework on Agile methodologies, risk management, and stakeholder analysis; led a capstone project simulating a cross-functional product launch.',
				]}
				data={'09.21 05.21'}
				preHeader={'President of the Data Analytics Club at CareerOS Academy'}
				location={'Barcelona, Spain'}
				title={'MSc in Project Management'}
			/>
			<SectionHeader text="ADDITIONAL INFORMATION & SKILLS" />
			<SectionList
				data={'Languages:'}
				otherText={'Spanish (Native), English (Fluent), Italian (Intermediate)'}
			/>
			<SectionList
				data={'Additional Skills:'}
				otherText={
					'NIST Cybersecurity Framework Microsoft Office Kali Linux Incident Response Planning Firewall Configuration AWS Security AES Encryption'
				}
			/>
			<BTN setModalClose={props.setModalClose} />
		</div>
	);
};

export default CvContainer;
