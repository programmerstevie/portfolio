import type { PortfolioProjectData, ProjectName } from './resources/types';
import haliteProjectData from './HALite';
import diligentlyaiProjectData from './DiligentlyAI';
import tasqueProjectData from './Tasque';

const projectData: Record<ProjectName, PortfolioProjectData> = {
	HALite: haliteProjectData,
	DiligentlyAI: diligentlyaiProjectData,
	Tasque: tasqueProjectData
};

export default projectData;
