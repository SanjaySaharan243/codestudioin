import {describe,it,expect} from 'vitest';
import {cCourseModules,cLearningModules,cInterviewQuestions} from './c';
import {cCourseModules as foundations} from '../cCourseData';
describe('independent TechDepth C',()=>{
 it('retains 14 learning modules and 40 interview questions',()=>{expect(cLearningModules).toHaveLength(14);expect(cInterviewQuestions).toHaveLength(40);});
 it('has independently editable modules without dropping existing material',()=>{expect(cCourseModules).toEqual(foundations);expect(cCourseModules).not.toBe(foundations);expect(cCourseModules[0]).not.toBe(foundations[0]);expect(cCourseModules[0]?.quiz).not.toBe(foundations[0]?.quiz);});
});
