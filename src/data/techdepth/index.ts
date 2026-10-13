import { cCourse } from "./c";
import { cppCourse } from "./cpp";
import { javaCourse } from "./java";
import { pythonCourse } from "./python";
import { javascriptCourse } from "./javascript";
import { typescriptCourse } from "./typescript";
import { html5Course } from "./html5";
import { css3Course } from "./css3";
import { reactJsCourse } from "./react-js";
import { nextJsCourse } from "./next-js";
import { tailwindCssCourse } from "./tailwind-css";
import { webPerformanceAndAccessibilityCourse } from "./web-performance-and-accessibility";
import { nodeJsCourse } from "./node-js";
import { expressJsCourse } from "./express-js";
import { restApiDesignCourse } from "./rest-api-design";
import { authenticationAndAuthorizationCourse } from "./authentication-and-authorization";
import { springBootCourse } from "./spring-boot";
import { djangoCourse } from "./django";
import { flaskCourse } from "./flask";
import { fastapiCourse } from "./fastapi";
import { websocketsCourse } from "./websockets";
import { graphqlCourse } from "./graphql";
import { sqlCourse } from "./sql";
import { mongodbCourse } from "./mongodb";
import { redisCourse } from "./redis";
import { databaseDesignCourse } from "./database-design";
import { gitCourse } from "./git";
import { githubCourse } from "./github";
import { linuxCourse } from "./linux";
import { dockerCourse } from "./docker";
import { ciCdCourse } from "./ci-cd";
import { awsCourse } from "./aws";
import { vercelCourse } from "./vercel";
import { netlifyCourse } from "./netlify";
import { renderCourse } from "./render";
import { kubernetesCourse } from "./kubernetes";
import { pythonForDataScienceCourse } from "./python-for-data-science";
import { numpyCourse } from "./numpy";
import { pandasCourse } from "./pandas";
import { matplotlibCourse } from "./matplotlib";
import { dataScienceCourse } from "./data-science";
import { nlpCourse } from "./nlp";
import { scikitLearnCourse } from "./scikit-learn";
import { machineLearningCourse } from "./machine-learning";
import { pytorchCourse } from "./pytorch";
import { tensorflowCourse } from "./tensorflow";
import { generativeAiCourse } from "./generative-ai";
import { promptEngineeringCourse } from "./prompt-engineering";
import { ragCourse } from "./rag";
import { aiAgentsCourse } from "./ai-agents";
import { oopCourse } from "./oop";
import { operatingSystemsCourse } from "./operating-systems";
import { dbmsCourse } from "./dbms";
import { computerNetworksCourse } from "./computer-networks";
import { systemDesignCourse } from "./system-design";
import { softwareEngineeringCourse } from "./software-engineering";
import { sdlcSoftwareDevelopmentLifecycleCourse } from "./sdlc-software-development-lifecycle";
import type { TechDepthCourseData } from "./types";

export const techDepthCourses: Record<string, TechDepthCourseData> = {
  "c": cCourse,
  "cpp": cppCourse,
  "java": javaCourse,
  "python": pythonCourse,
  "javascript": javascriptCourse,
  "typescript": typescriptCourse,
  "html5": html5Course,
  "css3": css3Course,
  "react-js": reactJsCourse,
  "next-js": nextJsCourse,
  "tailwind-css": tailwindCssCourse,
  "web-performance-and-accessibility": webPerformanceAndAccessibilityCourse,
  "node-js": nodeJsCourse,
  "express-js": expressJsCourse,
  "rest-api-design": restApiDesignCourse,
  "authentication-and-authorization": authenticationAndAuthorizationCourse,
  "spring-boot": springBootCourse,
  "django": djangoCourse,
  "flask": flaskCourse,
  "fastapi": fastapiCourse,
  "websockets": websocketsCourse,
  "graphql": graphqlCourse,
  "sql": sqlCourse,
  "mongodb": mongodbCourse,
  "redis": redisCourse,
  "database-design": databaseDesignCourse,
  "git": gitCourse,
  "github": githubCourse,
  "linux": linuxCourse,
  "docker": dockerCourse,
  "ci-cd": ciCdCourse,
  "aws": awsCourse,
  "vercel": vercelCourse,
  "netlify": netlifyCourse,
  "render": renderCourse,
  "kubernetes": kubernetesCourse,
  "python-for-data-science": pythonForDataScienceCourse,
  "numpy": numpyCourse,
  "pandas": pandasCourse,
  "matplotlib": matplotlibCourse,
  "data-science": dataScienceCourse,
  "nlp": nlpCourse,
  "scikit-learn": scikitLearnCourse,
  "machine-learning": machineLearningCourse,
  "pytorch": pytorchCourse,
  "tensorflow": tensorflowCourse,
  "generative-ai": generativeAiCourse,
  "prompt-engineering": promptEngineeringCourse,
  "rag": ragCourse,
  "ai-agents": aiAgentsCourse,
  "oop": oopCourse,
  "operating-systems": operatingSystemsCourse,
  "dbms": dbmsCourse,
  "computer-networks": computerNetworksCourse,
  "system-design": systemDesignCourse,
  "software-engineering": softwareEngineeringCourse,
  "sdlc-software-development-lifecycle": sdlcSoftwareDevelopmentLifecycleCourse,
};

export const getTechDepthCourse = (slug: string) => techDepthCourses[slug];
export type { TechDepthCourseData, TechDepthModule, TechDepthQA } from "./types";
