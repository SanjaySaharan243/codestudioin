import type { FreeVaultCourse } from "../vaultTypes";
import { course as dsa } from "./dsa";
import { course as oops_concepts } from "./oops-concepts";
import { course as operating_systems } from "./operating-systems";
import { course as dbms } from "./dbms";
import { course as computer_networks } from "./computer-networks";
import { course as sql } from "./sql";
import { course as pseudocode_programming } from "./pseudocode-programming";
import { course as aptitude } from "./aptitude";

export const freeVaultCourses: FreeVaultCourse[] = [
  dsa,
  oops_concepts,
  operating_systems,
  dbms,
  computer_networks,
  sql,
  pseudocode_programming,
  aptitude,
];

export const getFreeCourse = (slug: string): FreeVaultCourse | undefined =>
  freeVaultCourses.find((c) => c.slug === slug);
