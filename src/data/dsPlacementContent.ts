import type { CourseModule } from "./courseModuleTypes";

export const dsPlacementModules: CourseModule[] = [
  {
    id: "dsPlacementModules-m1",
    number: 1,
    title: "Introduction to Data Science",
    emoji: "\ud83d\ude80",
    summary: "This module builds the foundation for the entire Data Science course. It explains what data science is, how it differs from related fields, what kinds of data exist, how data science projects work, and why data quality m",
    content: `## Introduction to Data Science

This module builds the foundation for the entire Data Science course. It explains what data science is, how it differs from related fields, what kinds of data exist, how data science projects work, and why data quality matters.
### 1. What is Data Science?
**Definition**
Data Science is the field of extracting useful knowledge, patterns, and insights from data using statistics, programming, domain knowledge, and analytical methods.
**Simple idea**
Data science turns raw data into decisions.
**Example**
A company may collect customer purchase records and use data science to find:
- Which products sell best.
- Which customers are likely to return.
- Which regions need more marketing.
Why it matters
Modern organizations generate huge amounts of data. Data science helps convert that data into business value.

---

### 2. Why Data Science is Important
Title: Value of working with data
Data science is important because it helps people and organizations:
- Make better decisions.
- Predict future outcomes.
- Understand customer behavior.
- Improve products and services.
- Detect risks and anomalies.
**Example**
A hospital can use data to predict patient readmission risk and improve care planning.

---

### 3. Data Science vs Data Analytics vs Machine Learning
Title: Related but different fields
Data Science
A broad field that includes data collection, cleaning, analysis, visualization, statistics, and machine learning.
Data Analytics
Focuses more on analyzing existing data to answer business questions and create reports or dashboards.
Machine Learning
A part of data science that builds models which learn patterns from data and make predictions.
Quick comparison
Field
	Main Focus
	Output
	Data Science
	End-to-end data problem solving
	Insights, models, decisions
	Data Analytics
	Descriptive and diagnostic analysis
	Reports, dashboards
	Machine Learning
	Prediction and pattern learning
	Trained models
	Example
- Data analytics: “What happened last quarter?”
- Data science: “Why did it happen, and what should we do?”
- Machine learning: “Can we predict what will happen next?”

---

### 4. Data Science Lifecycle
Title: Step-by-step process
A typical data science workflow includes:
1. Define the problem.
2. Collect data.
3. Clean and prepare data.
4. Explore the data.
5. Build features.
6. Analyze or model the data.
7. Evaluate results.
8. Communicate insights.
9. Deploy if needed.
10. Monitor and improve.
Why this matters
A data science project is not just analysis; it is an end-to-end cycle from question to action.

---

### 5. Types of Data
Title: Different forms of data
#### 5.1 Structured Data
Data arranged in rows and columns.
**Examples**
- Excel sheets.
- SQL tables.
- Customer records.
#### 5.2 Semi-Structured Data
Data with some organization but not a strict table format.
**Examples**
- JSON.
- XML.
- Log files.
#### 5.3 Unstructured Data
Data without a fixed format.
**Examples**
- Images.
- Videos.
- Audio.
- Text documents.
- Social media posts.
Why this matters
The type of data affects how it is stored, processed, and analyzed.

---

### 6. Quantitative and Qualitative Data
Title: Numeric and categorical information
Quantitative data
Data that can be measured numerically.
**Examples**
- Age.
- Salary.
- Sales.
- Temperature.
Qualitative data
Data that describes categories or attributes.
**Examples**
- Gender.
- Color.
- Product type.
- Customer feedback.
Subtypes of quantitative data
- Discrete: countable values, such as number of orders.
- Continuous: values on a scale, such as height or revenue.

---

### 7. Primary and Secondary Data
Title: Where data comes from
Primary data
Collected directly for a specific purpose.
**Examples**
- Surveys.
- Interviews.
- Experiments.
- Sensor readings.
Secondary data
Already collected by someone else and reused.
**Examples**
- Government reports.
- Public datasets.
- Research papers.
- Company records.
**Example**
A company may run its own survey to collect customer satisfaction data, which is primary data.

---

### 8. Data Sources
Title: Common places data comes from
Data may come from:
- Databases.
- APIs.
- Spreadsheets.
- Web pages.
- Sensors and IoT devices.
- Application logs.
- Surveys and forms.
- Public datasets.
Why this matters
Knowing the source helps you understand reliability, freshness, and format.

---

### 9. Data Science Tools and Languages
Title: Common tools
Programming languages
- Python
- R
- SQL
Python libraries
- NumPy
- Pandas
- Matplotlib
- Seaborn
- Scikit-learn
Other tools
- Jupyter Notebook
- Excel
- Tableau
- Power BI
- Git and GitHub
**Why Python is popular**
Python is readable, flexible, and has a strong data ecosystem.

---

### 10. Data Quality
Title: Good data leads to good results
Data quality refers to how accurate, complete, consistent, and reliable data is.
Common quality issues
- Missing values.
- Duplicate rows.
- Incorrect values.
- Inconsistent formats.
- Outliers.
- Noise.
**Example**
If a dataset has ages like 25, 26, “twenty-seven,” and blank entries, the data quality is poor.
Why it matters
Poor data quality leads to misleading analysis and weak decisions.

---

### 11. Data Cleaning Basics
Title: Fixing raw data
Data cleaning is the process of correcting or removing bad data.
Common cleaning tasks
- Remove duplicates.
- Fill missing values.
- Fix data types.
- Standardize text.
- Handle outliers.
- Correct formatting issues.
**Example**
Dates may appear in different styles like:
- 09/07/2026
- 2026-07-09
- July 9, 2026
These should be standardized before analysis.

---

### 12. Data Exploration
Title: Look at data before conclusions
Before analyzing deeply, a data scientist explores the dataset to understand patterns and structure.
Questions asked during exploration
- How many rows and columns are there?
- Are there missing values?
- What is the distribution of key variables?
- Are there outliers?
- Are any variables correlated?
Why exploration matters
It helps you avoid wrong assumptions and choose the right analysis method.

---

### 13. Problem Types in Data Science
Title: Different kinds of tasks
Data science problems often fall into these categories:
Descriptive
What happened?
Diagnostic
Why did it happen?
Predictive
What is likely to happen next?
Prescriptive
What should we do about it?
**Example**
For sales data:
- Descriptive: sales dropped last month.
- Diagnostic: sales dropped because traffic decreased.
- Predictive: sales may drop again next month.
- Prescriptive: increase promotions in weak regions.

---

### 14. Domain Knowledge
Title: Understanding the business context
Domain knowledge means understanding the field where the data comes from.
**Examples**
- Healthcare data needs medical context.
- Financial data needs banking context.
- Retail data needs customer and sales context.
Why it matters
A good model or analysis is not enough if it is not meaningful in the real-world domain.

---

### 15. Roles in Data Science
Title: Common job roles
Data Scientist
Builds models, analyzes data, and derives insights.
Data Analyst
Focuses on reporting, dashboards, and descriptive analysis.
Data Engineer
Builds pipelines and manages data systems.
Machine Learning Engineer
Deploys and maintains ML models.
Business Analyst
Connects data insights to business decisions.

---

### 16. Real-World Applications
Title: Where data science is used
Data science is used in:
- Healthcare.
- Finance.
- Retail.
- Marketing.
- Transportation.
- E-commerce.
- Education.
- Manufacturing.
Example applications
- Fraud detection.
- Recommendation systems.
- Demand forecasting.
- Patient risk prediction.
- Customer segmentation.

---

Python Code Examples
Load a dataset
python
import pandas as pd


df = _csv("")
print(())
Check structure
python
print()
print(())
Check missing values
python
print(().sum())
Describe numeric columns
python
print(())

---

Diagram
flowchart LR
A[Problem] --> B[Collect Data]
B --> C[Clean Data]
C --> D[Explore Data]
D --> E[Analyze or Model]
E --> F[Interpret Results]
F --> G[Decision Making]
G --> H[Monitor and Improve]
This is the basic data science workflow.

---

Quick Formula Sheet
Data science is more about process and analysis in this module, but a few basic statistical ideas matter:
- Mean:
xˉ=∑xin\\bar{x} = \\frac{\\sum x_i}{n}xˉ=n∑xi​​
- Median: middle value after sorting.
- Mode: most frequent value.
- Range:
Range=Max−MinRange = Max - MinRange=Max−Min

---

Module 1 Revision Sheet
- Data science extracts useful knowledge from data.
- It combines programming, statistics, and domain knowledge.
- Data science is broader than machine learning.
- Data types include structured, semi-structured, and unstructured data.
- Data quality is critical.
- Data cleaning prepares data for analysis.
- Domain knowledge helps interpret results correctly.
- Data science is used in many real-world industries.
Practice Drill
1. Define data science in one sentence.
2. Differentiate data science, data analytics, and machine learning.
3. Explain the data science lifecycle.
4. Give examples of structured and unstructured data.
5. Differentiate primary and secondary data.
### 6. What is data quality?
### 7. Why is data cleaning important?
8. Explain descriptive, predictive, and prescriptive analysis.
### 9. What is domain knowledge?
10. List any five applications of data science.`,
    quiz: [{"q": "The main focus of “Introduction to Data Science” is…", "options": ["Frontend UI", "The listed module topics", "Databases only", "Marketing"], "answer": 1, "explanation": "Review the module's topic list at the top of the module."}, {"q": "A best practice from this module is to…", "options": ["Skip evaluation", "Validate assumptions with data", "Ignore edge cases", "Avoid documentation"], "answer": 1, "explanation": "Always validate assumptions before drawing conclusions."}, {"q": "Which is a common mistake?", "options": ["Peeking at test data", "Using held-out sets", "Documenting steps", "Tracking metrics"], "answer": 0, "explanation": "Test-set leakage inflates metrics and misleads decisions."}],
    drill: ["Re-read and summarise “Introduction to Data Science” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "dsPlacementModules-m2",
    number: 2,
    title: "Python for Data Science",
    emoji: "\ud83d\udc0d",
    summary: "This module covers the Python skills you need to work with data: variables, data types, control flow, functions, file handling, and the main libraries used in data science. It is the practical programming base for the re",
    content: `## Python for Data Science

This module covers the Python skills you need to work with data: variables, data types, control flow, functions, file handling, and the main libraries used in data science. It is the practical programming base for the rest of the course.
### 1. Why Python for Data Science?
**Definition**
Python is a high-level programming language widely used in data science because it is simple to read, easy to learn, and supported by powerful data libraries.
Why it is popular
- Easy syntax.
- Large community.
- Strong support for data analysis, visualization, and machine learning.
- Works well with notebooks and interactive analysis.
Example use cases
- Cleaning data.
- Analyzing spreadsheets.
- Building charts.
- Preparing data for machine learning.

---

### 2. Python Basics
Title: Building blocks of programming
#### 2.1 Variables
Variables store values.
python
name = "Asha"
age = 22
salary = 50000
#### 2.2 Data types
Common Python data types:
- int → whole numbers.
- float → decimal numbers.
- str → text.
- bool → True or False.
python
x = 10
y = 3.5
z = "Data"
flag = True
#### 2.3 Type conversion
Sometimes data types need to be changed.
python
age = "25"
age = int(age)

---

### 3. Operators
Title: Performing actions on data
Arithmetic operators
- + addition
- - subtraction
- * multiplication
- / division
- // floor division
- % modulus
- ** power
python
a = 10
b = 3
print(a + b)
print(a ** b)
Comparison operators
- ==
- !=
- >
- <
- >=
- <=
Logical operators
- and
- or
- not

---

### 4. Control Flow
Title: Making decisions in code
4.1 if statement
Used to run code only if a condition is true.
python
score = 80
if score >= 50:
    print("Pass")
4.2 if-else
python
score = 40
if score >= 50:
    print("Pass")
else:
    print("Fail")
4.3 if-elif-else
Used for multiple conditions.
python
marks = 75
if marks >= 90:
    print("A")
elif marks >= 70:
    print("B")
else:
    print("C")

---

### 5. Loops
Title: Repeating tasks
5.1 for loop
Used to iterate over a sequence.
python
for i in range(5):
    print(i)
5.2 while loop
Runs while a condition remains true.
python
count = 0
while count < 3:
    print(count)
    count += 1
Why loops matter in data science
They help when processing multiple rows, files, or values.

---

### 6. Data Structures
Title: Organizing data in Python
#### 6.1 List
Ordered, mutable collection.
python
numbers = [1, 2, 3, 4]
#### 6.2 Tuple
Ordered, immutable collection.
python
point = (10, 20)
6.3 Set
Unordered collection of unique values.
python
items = {1, 2, 3}
#### 6.4 Dictionary
Key-value structure.
python
student = {"name": "Ravi", "age": 21}
Why useful
Data science often involves lists of values, records, and mappings.

---

### 7. Working with Strings
Title: Text handling
Strings are used for names, labels, categories, and text data.
Common operations
- lower()
- upper()
- strip()
- replace()
- split()
python
text = "  Hello Data Science  "
print(().lower())
Why important
Text cleaning is often the first step in data preprocessing.

---

### 8. Functions
Title: Reusable code blocks
Functions help avoid repetition and make code easier to manage.
python
def add(a, b):
    return a + b


print(add(3, 5))
Why functions matter
- Improve readability.
- Reduce errors.
- Make code reusable.
Parameters and return values
- Parameters are inputs to a function.
- Return value is the output from the function.

---

### 9. Modules and Libraries
Title: Reusing external code
A module is a Python file with code. A library is a collection of modules.
Importing modules
python
import math
print((25))
Why libraries matter in data science
Libraries provide ready-made functions for:
- Math.
- Data analysis.
- Visualization.
- Machine learning.

---

### 10. File Handling
Title: Reading and writing files
Data science often works with external data files like CSV and text files.
Read a file
python
with open("", "r") as f:
    content = ()
    print(content)
Write to a file
python
with open("", "w") as f:
    ("Hello")
Why important
Most real datasets come from files or storage systems.

---

### 11. Error Handling
Title: Handle mistakes gracefully
Programs may fail due to wrong input or missing files.
python
try:
    x = int("abc")
except ValueError:
    print("Invalid number")
Why useful
It prevents crashes and helps make code robust.

---

### 12. Jupyter Notebook
Title: Interactive data analysis environment
Jupyter Notebook is widely used in data science because it allows:
- Running code in cells.
- Adding notes and explanations.
- Visualizing results immediately.
Why useful
It is ideal for exploration, analysis, and documentation.

---

### 13. NumPy Introduction
Title: Numerical computing
NumPy is a core Python library for numerical computation.
Main features
- Arrays.
- Mathematical operations.
- Vectorized computation.
- Matrix handling.
**Example**
python
import numpy as np


arr = ([1, 2, 3, 4])
print(arr * 2)
Why it matters
NumPy is faster and more efficient than regular Python lists for numeric operations.

---

### 14. Pandas Introduction
Title: Data handling library
Pandas is the main library for working with tabular data.
Main structures
- Series: one-dimensional labeled data.
- DataFrame: two-dimensional table.
**Example**
python
import pandas as pd


df = pd.DataFrame({
    "name": ["A", "B"],
    "age": [20, 21]
})
print(df)
Why it is important
Pandas is used for:
- Reading CSV files.
- Cleaning data.
- Filtering rows.
- Grouping and aggregating.
- Handling missing values.

---

### 15. Basic Pandas Operations
Title: Common tasks
Load data
python
df = _csv("")
View data
python
print(())
print(())
Get shape
python
print()
Column selection
python
print(df["age"])
Filtering rows
python
print(df[df["age"] > 25])

---

### 16. Why Python Skills Matter for Data Science
Title: Practical relevance
Python is not only used to write programs; it is used to:
- Clean datasets.
- Automate repeated tasks.
- Explore patterns.
- Build analysis workflows.
- Support machine learning.
If you know Python well, the rest of the data science pipeline becomes much easier.

---

Code Practice Set
Variables and conditions
python
age = 24
if age >= 18:
    print("Adult")
Loop through a list
python
marks = [50, 60, 70]
for m in marks:
    print(m)
Dictionary example
python
person = {"name": "Ravi", "city": "Delhi"}
print(person["name"])
Simple function
python
def square(x):
    return x * x


print(square(6))
NumPy array
python
import numpy as np
a = ([1, 2, 3])
print(())
Pandas DataFrame
python
import pandas as pd
df = pd.DataFrame({"x": [1, 2], "y": [3, 4]})
print(df["x"].sum())

---

Diagram
flowchart LR
A[Python Basics] --> B[Control Flow]
B --> C[Data Structures]
C --> D[Functions]
D --> E[File Handling]
E --> F[NumPy]
F --> G[Pandas]
G --> H[Data Analysis]

---

Quick Formula Sheet
This module is mainly programming-based, but a few operations are useful:
- Sum:
∑xi\\sum x_i∑xi​
- Mean:
xˉ=∑xin\\bar{x} = \\frac{\\sum x_i}{n}xˉ=n∑xi​​
- Element-wise multiplication in NumPy:
a×ba \\times ba×b

---

Module 2 Revision Sheet
- Python is the main programming language for data science.
- Variables store values and data types matter.
- Conditions and loops control program flow.
- Lists, tuples, sets, and dictionaries are core data structures.
- Functions help reuse code.
- NumPy supports fast numerical computing.
- Pandas is the main library for tabular data.
- Jupyter Notebook is ideal for interactive analysis.
- File handling and error handling are important for real data work.
Practice Drill
### 1. What are the main data types in Python?
2. Differentiate list and tuple.
3. Explain if-elif-else with an example.
### 4. What is the use of a function?
### 5. Why is NumPy important?
### 6. What is a DataFrame?
### 7. How do you read a CSV file using Pandas?
### 8. What is the role of error handling?
### 9. Why is Jupyter Notebook useful for data science?
10. Write a small Python program using a loop and a function.`,
    quiz: [{"q": "Which library gives DataFrames?", "options": ["NumPy", "Pandas", "Matplotlib", "Scikit-learn"], "answer": 1, "explanation": "pandas provides Series and DataFrame."}, {"q": "NumPy arrays are…", "options": ["Slower than lists", "Homogeneously typed, vectorised", "Only 1-D", "Only integers"], "answer": 1, "explanation": "ndarrays are homogeneous and support vectorised ops."}, {"q": "Jupyter Notebook is used to…", "options": ["Compile C code", "Interactively explore data and prose", "Deploy servers", "Manage git"], "answer": 1, "explanation": "Notebooks mix code, output and narrative."}],
    drill: ["Re-read and summarise “Python for Data Science” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "dsPlacementModules-m3",
    number: 3,
    title: "Data Wrangling and Data Preprocessing",
    emoji: "\ud83e\uddf9",
    summary: "This module explains how to turn raw, messy data into clean, analysisready data. It is one of the most important parts of data science because the quality of your analysis depends heavily on how well the data is prepared",
    content: `## Data Wrangling and Data Preprocessing

This module explains how to turn raw, messy data into clean, analysis-ready data. It is one of the most important parts of data science because the quality of your analysis depends heavily on how well the data is prepared.
### 1. What is Data Wrangling?
**Definition**
Data wrangling is the process of collecting, cleaning, transforming, and organizing raw data so it becomes suitable for analysis.
**Simple idea**
Raw data is often messy, incomplete, and inconsistent. Wrangling fixes it.
**Example**
A dataset may have:
- Missing ages.
- Duplicate customer records.
- Different date formats.
- Spelling variations in the same category.
Wrangling makes the dataset usable.

---

### 2. What is Data Preprocessing?
**Definition**
Data preprocessing is the set of steps applied to raw data before analysis or modeling.
Difference from wrangling
- Data wrangling is a broad term covering cleaning and organizing data.
- Data preprocessing is usually the more technical step used before analytics or machine learning.
In practice, the terms are often used together.

---

### 3. Why Data Wrangling is Important
Title: Data quality determines results
If data is bad, the results will also be bad.
Why it matters
- Improves accuracy of analysis.
- Reduces errors.
- Makes data consistent.
- Helps models perform better.
- Saves time later in the pipeline.
**Example**
If 20% of values in a salary column are missing and you ignore them, your analysis may be wrong.

---

### 4. Common Data Problems
Title: Typical issues in raw data
#### 4.1 Missing values
Some cells are empty.
#### 4.2 Duplicate rows
Same record appears more than once.
#### 4.3 Inconsistent data
Same information written in different formats.
#### 4.4 Wrong data types
Numbers stored as text, or dates stored incorrectly.
#### 4.5 Outliers
Values that are extremely different from the rest.
#### 4.6 Noise
Random errors or irrelevant values.
#### 4.7 Mixed categories
For example, “M”, “Male”, and “male” all mean the same thing.

---

### 5. Data Cleaning
Title: Removing errors and inconsistencies
Data cleaning is the process of detecting and fixing problems in data.
Main tasks
- Remove duplicates.
- Fix incorrect values.
- Standardize formats.
- Handle missing values.
- Correct data types.
- Remove invalid entries.
**Example**
If a column contains ages like:
- 22
- 23
- -5
- 200
Then -5 and 200 are likely invalid and need correction or removal.

---

### 6. Handling Missing Values
Title: Dealing with incomplete data
Missing values are one of the most common problems in data science.
Why values go missing
- User did not fill a field.
- Sensor failed.
- Data entry was incomplete.
- System error.
Common strategies
#### 6.1 Remove rows
Use when only a small number of rows are missing data.
#### 6.2 Remove columns
Use when a column has too many missing values.
#### 6.3 Fill with mean
Useful for numeric data.
#### 6.4 Fill with median
Better when data has outliers.
#### 6.5 Fill with mode
Useful for categorical data.
#### 6.6 Forward fill / backward fill
Often used in time series.
#### 6.7 Predictive imputation
Use other columns to estimate missing values.
**Example**
If age is missing:
- Fill with median age.
If city is missing:
- Fill with most common city.

---

### 7. Handling Duplicates
Title: Remove repeated records
Duplicate rows can cause bias and distort analysis.
Why duplicates happen
- Data merged from multiple sources.
- User submitted the same form twice.
- System recorded the same event more than once.
Solution
Remove exact duplicates or identify partial duplicates.
**Example**
If a customer appears twice with the same ID and details, one record should usually be removed.

---

### 8. Outliers
Title: Unusually high or low values
An outlier is a value that is far from most other values in the dataset.
**Example**
If most people in a dataset are between ages 18 and 60, an age of 500 is clearly an outlier.
Why outliers matter
- They can distort mean and variance.
- They may represent errors.
- Sometimes they are important real events, such as fraud.
Ways to handle outliers
- Remove them.
- Cap them.
- Transform them.
- Investigate whether they are valid.

---

### 9. Data Transformation
Title: Change data into a better form
Data transformation means modifying data so it becomes more useful.
Common transformations
- Log transformation.
- Square root transformation.
- Scaling.
- Encoding.
- Aggregation.
- Converting units.
Why it helps
Some methods work better when values are in a certain range or distribution.
**Example**
Income data is often heavily skewed. A log transform may make it easier to analyze.

---

### 10. Normalization and Standardization
Title: Bring features to comparable scale
#### 10.1 Normalization
Scales values to a fixed range, often 0 to 1.
x′=x−xminxmax−xminx' = \\frac{x - x_{min}}{x_{max} - x_{min}}x′=xmax​−xmin​x−xmin​​
#### 10.2 Standardization
Transforms data to have mean 0 and standard deviation 1.
z=x−μσz = \\frac{x - \\mu}{\\sigma}z=σx−μ​
When to use
- Normalization is useful when values need to be bounded.
- Standardization is useful when features have different units and scale.
**Example**
Age and income are on very different scales. Scaling helps them contribute more fairly to analysis or modeling.

---

### 11. Encoding Categorical Variables
Title: Convert text categories into numbers
Most analysis methods need numerical inputs.
#### 11.1 Label encoding
Assign a number to each category.
**Example**
- Red = 0
- Blue = 1
- Green = 2
#### 11.2 One-hot encoding
Create separate binary columns for each category.
**Example**
Color = Red, Blue, Green
Becomes:
- Red: 1, 0, 0
- Blue: 0, 1, 0
- Green: 0, 0, 1
When to use
- One-hot encoding is common for nominal categories.
- Label encoding may be suitable for ordinal categories.

---

### 12. Feature Creation
Title: Build new useful variables
Feature creation means making new columns from existing ones.
**Examples**
- Age group from age.
- Total price from quantity × unit price.
- Day of week from date.
- Customer tenure from signup date.
Why useful
New features can reveal patterns that raw columns do not show directly.

---

### 13. Data Integration
Title: Combine data from multiple sources
Often, useful data is spread across multiple files or tables.
Common operations
- Merge.
- Join.
- Append.
- Concatenate.
**Example**
A sales table and a customer table can be merged using customer ID.
Why important
Combining sources gives a fuller picture for analysis.

---

### 14. Grouping and Aggregation
Title: Summarize data
Grouping means organizing rows by category. Aggregation means computing summaries over groups.
**Examples**
- Total sales by region.
- Average salary by department.
- Number of customers by city.
Common aggregation functions
- Sum.
- Mean.
- Count.
- Min.
- Max.
Why useful
Group-level summaries often reveal trends more clearly than raw rows.

---

### 15. Data Formatting
Title: Make data consistent
Formatting issues are common in real datasets.
Common formatting problems
- Different date formats.
- Inconsistent capitalization.
- Extra spaces.
- Currency symbols mixed with numbers.
- Mixed units.
**Example**
“ new york ”, “New York”, and “NEW YORK” should be standardized to one format.

---

### 16. Text Cleaning
Title: Preparing text columns
Text fields often need extra processing.
Common steps
- Lowercasing.
- Removing punctuation.
- Removing extra spaces.
- Removing stop words.
- Tokenization.
- Lemmatization or stemming.
**Example**
“Machine Learning!” and “machine learning” should be treated similarly in many cases.

---

### 17. Time and Date Preprocessing
Title: Handle temporal data
Dates and times need special handling because they carry useful structure.
Common steps
- Convert to proper datetime format.
- Extract month, day, weekday, hour.
- Sort chronologically.
- Handle missing timestamps.
**Example**
From a purchase date, you can derive:
- Day of week.
- Month.
- Holiday period.
These features may help analysis.

---

### 18. Data Validation
Title: Check if data is correct
Validation ensures that the cleaned data follows expected rules.
**Examples**
- Age should not be negative.
- Ratings should be between 1 and 5.
- Dates should be valid.
- IDs should be unique.
Why important
Validation prevents hidden errors from entering analysis or modeling.

---

### 19. Data Pipeline Concept
Title: Repeatable preprocessing
A data pipeline is a sequence of steps that transforms raw data into final cleaned data.
Benefits
- Consistency.
- Reproducibility.
- Less manual work.
- Easier debugging.
Example pipeline
Load data → clean missing values → remove duplicates → encode categories → scale features → save cleaned dataset.

---

### 20. Best Practices
Title: Good preprocessing habits
- Understand the data before cleaning.
- Keep a copy of raw data.
- Apply transformations consistently.
- Avoid leaking test data into training preprocessing.
- Document all cleaning decisions.
- Check results after every major step.
Why this matters
Good preprocessing is not just about fixing data; it is about preserving meaning while preparing it for analysis.

---

Python Code Examples
Remove duplicates
python
import pandas as pd


df = _csv("")
df = _duplicates()
Fill missing numeric values
python
df["age"] = df["age"].fillna(df["age"].median())
Fill missing categorical values
python
df["city"] = df["city"].fillna(df["city"].mode()[0])
Standardization
python
from  import StandardScaler


scaler = StandardScaler()
df[["age", "income"]] = _transform(df[["age", "income"]])
One-hot encoding
python
df = _dummies(df, columns=["city"])
Convert date column
python
df["date"] = _datetime(df["date"])
df["month"] = df["date"].
df["weekday"] = df["date"]._name()

---

Diagram
flowchart LR
A[Raw Data] --> B[Remove Duplicates]
B --> C[Handle Missing Values]
C --> D[Fix Types and Formats]
D --> E[Encode Categories]
E --> F[Scale Features]
F --> G[Create New Features]
G --> H[Clean Dataset]

---

Quick Formula Sheet
- Normalization:
x′=x−xminxmax−xminx' = \\frac{x - x_{min}}{x_{max} - x_{min}}x′=xmax​−xmin​x−xmin​​
- Standardization:
z=x−μσz = \\frac{x - \\mu}{\\sigma}z=σx−μ​
- Mean:
xˉ=∑xin\\bar{x} = \\frac{\\sum x_i}{n}xˉ=n∑xi​​
- Median: middle value after sorting.
- Mode: most frequent value.

---

Module 3 Revision Sheet
- Data wrangling converts raw data into usable data.
- Data preprocessing prepares data before analysis or modeling.
- Missing values can be removed or imputed.
- Duplicates should usually be removed.
- Outliers may be valid or erroneous.
- Normalization and standardization help scale features.
- Categorical data often needs encoding.
- Feature creation can improve analysis quality.
- Grouping and aggregation help summarize data.
Practice Drill
1. Define data wrangling.
2. Differentiate data wrangling and data preprocessing.
### 3. Why are missing values a problem?
4. Explain three ways to handle missing values.
### 5. What is an outlier?
6. Differentiate normalization and standardization.
7. Explain one-hot encoding with an example.
### 8. What is feature creation?
### 9. Why is data validation important?
10. Write the general steps of a preprocessing pipeline.`,
    quiz: [{"q": "Missing numeric values are commonly imputed with…", "options": ["Mode", "Mean or median", "Random string", "One-hot"], "answer": 1, "explanation": "Mean/median imputation is standard for numeric features."}, {"q": "Standardisation transforms features to…", "options": ["[0,1] range", "Zero mean, unit variance", "Categorical", "Log scale"], "answer": 1, "explanation": "z-score standardisation: (x-μ)/σ."}, {"q": "Outliers can be detected via…", "options": ["IQR / z-score", "Random shuffle", "SQL JOIN", "Softmax"], "answer": 0, "explanation": "IQR-based rules or z-score thresholds are common."}],
    drill: ["Re-read and summarise “Data Wrangling and Data Preprocessing” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "dsPlacementModules-m4",
    number: 4,
    title: "Exploratory Data Analysis and Visualization",
    emoji: "\ud83d\udd0d",
    summary: "This module explains how to explore data, summarize it, and present insights clearly using charts and graphs. It is one of the most important parts of data science because it helps you understand patterns, detect problem",
    content: `## Exploratory Data Analysis and Visualization

This module explains how to explore data, summarize it, and present insights clearly using charts and graphs. It is one of the most important parts of data science because it helps you understand patterns, detect problems, and communicate findings effectively.
### 1. What is Exploratory Data Analysis?
**Definition**
Exploratory Data Analysis, or EDA, is the process of examining a dataset to understand its structure, patterns, relationships, and unusual values before building conclusions or models.
**Simple idea**
EDA means “look at the data carefully before making decisions.”
Why it matters
- Helps you understand what the data contains.
- Reveals missing values and outliers.
- Shows patterns and trends.
- Helps choose the right preprocessing and modeling steps.
**Example**
If sales data shows unusual spikes in one month, EDA helps determine whether they were caused by promotions, holidays, or data errors.

---

### 2. Goals of EDA
Title: What EDA tries to find
EDA usually answers questions like:
- How many rows and columns are there?
- What types of variables exist?
- Are there missing values?
- Are there outliers?
- What is the distribution of the data?
- Are variables related to each other?
Importance
EDA converts raw numbers into useful understanding before deeper analysis.

---

### 3. Types of Analysis in EDA
Title: Different ways to explore data
#### 3.1 Univariate Analysis
Study one variable at a time.
**Example**
- Distribution of age.
- Frequency of product categories.
#### 3.2 Bivariate Analysis
Study the relationship between two variables.
**Example**
- Income vs spending.
- Age vs purchase amount.
#### 3.3 Multivariate Analysis
Study relationships among more than two variables.
**Example**
- Age, income, and spending together.

---

### 4. Descriptive Statistics
Title: Summary measures
Descriptive statistics summarize the important characteristics of a dataset.
Common measures
- Mean
- Median
- Mode
- Range
- Variance
- Standard deviation
- Quartiles
Why important
These measures give a quick picture of the data without looking at every row.
**Example**
If the mean salary is very high but the median is much lower, the dataset may be skewed by a few high values.

---

### 5. Distribution Analysis
Title: Understand how values are spread
A distribution shows how values are arranged across the range.
**Common patterns**
- Normal distribution.
- Skewed distribution.
- Uniform distribution.
- Multimodal distribution.
Why it matters
The shape of the distribution affects how you interpret data and choose methods.
**Example**
Income often has a right-skewed distribution because a few people earn much more than the majority.

---

### 6. Central Tendency and Dispersion
Title: Location and spread
Central tendency
Shows the center of the data:
- Mean.
- Median.
- Mode.
Dispersion
Shows how spread out the data is:
- Range.
- Variance.
- Standard deviation.
- Interquartile range.
Why important
Two datasets may have the same mean but very different spread.

---

### 7. Correlation Analysis
Title: Relationship between variables
Correlation measures the strength and direction of a relationship between two numerical variables.
Correlation coefficient
Usually ranges from -1 to 1.
- 1 = perfect positive relationship.
- 0 = no linear relationship.
- -1 = perfect negative relationship.
**Example**
If temperature rises and ice cream sales also rise, the correlation is positive.
Important note
Correlation does not always mean causation.

---

### 8. Outlier Detection in EDA
Title: Spot unusual values
Outliers can reveal:
- Data entry errors.
- Rare but important events.
- Special cases.
Common ways to detect outliers
- Box plots.
- Z-score.
- IQR method.
- Scatter plots.
**Example**
If most customers spend between 100 and 1000, but one record shows 100000, that may need review.

---

### 9. Data Visualization
Title: Presenting data visually
Data visualization means using charts, graphs, and plots to understand and communicate data.
Why it matters
- Easier to understand than tables.
- Shows trends quickly.
- Highlights patterns and outliers.
- Helps present results to non-technical audiences.

---

### 10. Principles of Good Visualization
Title: Make charts useful
A good chart should be:
- Clear.
- Simple.
- Accurate.
- Properly labeled.
- Easy to interpret.
Best practices
- Use proper titles.
- Label axes.
- Choose the right chart type.
- Avoid clutter.
- Use consistent colors.
- Do not distort values.

---

### 11. Common Chart Types
Title: Charts used in data science
#### 11.1 Bar chart
Used to compare categories.
**Example**
- Sales by product.
- Number of students by department.
#### 11.2 Line chart
Used to show change over time.
**Example**
- Monthly revenue.
- Temperature over days.
#### 11.3 Histogram
Shows the distribution of numerical data.
**Example**
- Age distribution.
- Salary spread.
#### 11.4 Box plot
Shows median, quartiles, and outliers.
#### 11.5 Scatter plot
Shows relationship between two numerical variables.
#### 11.6 Pie chart
Shows parts of a whole.
#### 11.7 Heatmap
Shows values using color intensity.

---

### 12. Matplotlib
Title: Basic plotting library
Matplotlib is a core Python library for creating plots.
Why it is used
- Flexible.
- Widely supported.
- Good for simple charts and customization.
**Example**
python
import  as plt


x = [1, 2, 3]
y = [2, 4, 6]


(x, y)
("Simple Line Plot")
("X")
("Y")
()

---

### 13. Seaborn
Title: Statistical visualization
Seaborn is built on Matplotlib and makes attractive statistical plots easier to create.
Why useful
- Better default style.
- Easy visualization of distributions and relationships.
- Works well with Pandas DataFrames.
Common plots
- histplot
- boxplot
- scatterplot
- countplot
- heatmap

---

### 14. Univariate Visualization
Title: One-variable charts
Common visualizations
- Histogram.
- Bar chart.
- Box plot.
- Count plot.
**Example**
Use a histogram to see how student ages are distributed.

---

### 15. Bivariate Visualization
Title: Two-variable charts
Common visualizations
- Scatter plot.
- Line chart.
- Grouped bar chart.
- Box plot by category.
**Example**
Use a scatter plot to study whether income increases with experience.

---

### 16. Multivariate Visualization
Title: More than two variables
Common methods
- Pair plots.
- Heatmaps.
- Facet plots.
- Bubble charts.
**Example**
A pair plot can show relationships among age, salary, and spending.

---

### 17. Handling Large Datasets in EDA
Title: Working efficiently
Large datasets may need:
- Sampling.
- Grouped summaries.
- Efficient filtering.
- Aggregation before plotting.
Why important
You may not always be able to visualize all rows directly, especially in very large datasets.

---

### 18. Storytelling with Data
Title: Explain insights clearly
Data storytelling means presenting findings in a way that helps others understand the message and take action.
Good storytelling includes
- Context.
- Problem.
- Key finding.
- Visual evidence.
- Conclusion.
**Example**
Instead of saying “sales dropped,” explain:
- When it happened.
- Which product or region was affected.
- What visual evidence supports the insight.
- What action is recommended.

---

### 19. Common EDA Mistakes
Title: What to avoid
- Looking at charts without understanding the data.
- Ignoring missing values.
- Misreading correlation as causation.
- Using the wrong chart type.
- Not checking outliers.
- Forgetting to label graphs.
- Drawing conclusions too early.

---

### 20. EDA Workflow
Title: Typical analysis process
1. Load the data.
2. Inspect shape and types.
3. Check missing values.
4. Remove duplicates.
5. Study distributions.
6. Find outliers.
7. Analyze correlations.
8. Visualize key variables.
9. Generate insights.
10. Document findings.

---

Python Code Examples
Basic EDA in Pandas
python
import pandas as pd


df = _csv("")
print(())
print()
print(())
print(())
print(().sum())
Histogram
python
import  as plt


(df["age"], bins=10)
("Age Distribution")
("Age")
("Frequency")
()
Scatter plot
python
(df["income"], df["spending"])
("Income vs Spending")
("Income")
("Spending")
()
Correlation heatmap
python
import seaborn as sns


corr = (numeric_only=True)
(corr, annot=True, cmap="coolwarm")
()
Box plot
python
(x=df["salary"])
()

---

Diagram
flowchart LR
A[Load Data] --> B[Inspect Data]
B --> C[Summary Statistics]
C --> D[Visualize Data]
D --> E[Find Patterns]
E --> F[Find Outliers]
F --> G[Generate Insights]

---

Quick Formula Sheet
- Mean:
xˉ=∑xin\\bar{x} = \\frac{\\sum x_i}{n}xˉ=n∑xi​​
- Median: middle value after sorting.
- Variance:
σ2=∑(xi−xˉ)2n\\sigma^2 = \\frac{\\sum (x_i-\\bar{x})^2}{n}σ2=n∑(xi​−xˉ)2​
- Standard deviation:
σ=σ2\\sigma = \\sqrt{\\sigma^2}σ=σ2​
- Correlation coefficient:
r=cov(x,y)σxσyr = \\frac{\\text{cov}(x,y)}{\\sigma_x \\sigma_y}r=σx​σy​cov(x,y)​

---

Module 4 Revision Sheet
- EDA means exploring data before modeling or conclusions.
- Univariate, bivariate, and multivariate analysis are core EDA types.
- Descriptive statistics summarize data.
- Correlation measures linear relationship but not causation.
- Outliers should be investigated carefully.
- Matplotlib and Seaborn are key visualization libraries.
- Good visualizations are clear, labeled, and appropriate.
- Data storytelling helps communicate insights effectively.
Practice Drill
1. Define exploratory data analysis.
2. Differentiate univariate and bivariate analysis.
### 3. What is correlation?
### 4. Why is correlation not the same as causation?
5. Name five common chart types.
### 6. What is a box plot used for?
7. Explain why visualization is important in data science.
### 8. What is the role of Seaborn?
9. List the steps of a basic EDA workflow.
### 10. What is data storytelling?`,
    quiz: [{"q": "A histogram shows…", "options": ["Category counts", "Distribution of a numeric variable", "Correlation", "Time series decomposition"], "answer": 1, "explanation": "Histograms visualise numeric distributions."}, {"q": "A boxplot highlights…", "options": ["Median, quartiles, outliers", "Only mean", "Only variance", "Only mode"], "answer": 0, "explanation": "Boxplots summarise 5-number summary + outliers."}, {"q": "A heatmap is useful for…", "options": ["Single value", "Correlation matrix", "One row", "One column"], "answer": 1, "explanation": "Heatmaps colour-encode matrices such as correlations."}],
    drill: ["Re-read and summarise “Exploratory Data Analysis and Visualization” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "dsPlacementModules-m5",
    number: 5,
    title: "Statistics for Data Science",
    emoji: "\ud83d\udcca",
    summary: "This module covers the statistical foundation needed to understand, summarize, and interpret data correctly. Statistics helps data scientists describe data, make inferences, test hypotheses, and support decisions with ev",
    content: `## Statistics for Data Science

This module covers the statistical foundation needed to understand, summarize, and interpret data correctly. Statistics helps data scientists describe data, make inferences, test hypotheses, and support decisions with evidence.
### 1. What is Statistics?
**Definition**
Statistics is the science of collecting, organizing, analyzing, interpreting, and presenting data.
Why it matters
Data science depends on statistics to turn raw data into meaningful conclusions.
Two broad branches
- Descriptive statistics: summarizes data.
- Inferential statistics: draws conclusions about a population from a sample.

---

### 2. Descriptive Statistics
Title: Summarize what the data shows
Descriptive statistics describe the main features of a dataset.
Common measures
- Mean.
- Median.
- Mode.
- Range.
- Variance.
- Standard deviation.
- Percentiles.
- Quartiles.
**Example**
If student scores are 60, 70, 80, 90:
- Mean gives the average.
- Median gives the middle value.
- Standard deviation shows spread.

---

### 3. Measures of Central Tendency
Title: Find the center of data
#### 3.1 Mean
The arithmetic average.
xˉ=∑xin\\bar{x} = \\frac{\\sum x_i}{n}xˉ=n∑xi​​
#### 3.2 Median
The middle value after sorting the data.
#### 3.3 Mode
The most frequent value.
When to use
- Mean: when data is fairly balanced.
- Median: when data has outliers.
- Mode: when finding the most common category or value.
**Example**
For 2, 3, 3, 5, 100:
- Mean is affected by 100.
- Median gives a better center.

---

### 4. Measures of Dispersion
Title: Measure spread or variability
#### 4.1 Range
Difference between max and min.
Range=Max−MinRange = Max - MinRange=Max−Min
#### 4.2 Variance
Average squared deviation from the mean.
σ2=∑(xi−xˉ)2n\\sigma^2 = \\frac{\\sum (x_i-\\bar{x})^2}{n}σ2=n∑(xi​−xˉ)2​
#### 4.3 Standard Deviation
Square root of variance.
σ=σ2\\sigma = \\sqrt{\\sigma^2}σ=σ2​
#### 4.4 Interquartile Range
Difference between Q3 and Q1.
IQR=Q3−Q1IQR = Q3 - Q1IQR=Q3−Q1
Why it matters
Two datasets can have the same mean but different spread.

---

### 5. Probability Basics
Title: Measuring uncertainty
Probability measures how likely an event is to happen.
0≤P(A)≤10 \\leq P(A) \\leq 10≤P(A)≤1
- 0 = impossible.
- 1 = certain.
**Example**
If a coin is fair:
P(H)=0.5P(H) = 0.5P(H)=0.5
Basic terms
- Sample space.
- Event.
- Outcome.

---

### 6. Types of Probability
Title: Common interpretations
#### 6.1 Theoretical probability
Based on known possible outcomes.
#### 6.2 Experimental probability
Based on actual experiments or observations.
#### 6.3 Subjective probability
Based on judgment or experience.

---

### 7. Conditional Probability
Title: Probability given another event
Conditional probability measures the probability of one event occurring given that another event has already occurred.
P(A∣B)=P(A∩B)P(B)P(A|B) = \\frac{P(A \\cap B)}{P(B)}P(A∣B)=P(B)P(A∩B)​
**Example**
Probability of a student passing given that they attended all classes.
Why important
Used heavily in data science, machine learning, and decision making.

---

### 8. Bayes’ Theorem
Title: Update probability with new information
Bayes’ theorem is a key probability rule used to revise beliefs after observing evidence.
P(A∣B)=P(B∣A)P(A)P(B)P(A|B) = \\frac{P(B|A)P(A)}{P(B)}P(A∣B)=P(B)P(B∣A)P(A)​
Meaning
- P(A)P(A)P(A): prior probability.
- P(B∣A)P(B|A)P(B∣A): likelihood.
- P(A∣B)P(A|B)P(A∣B): posterior probability.
**Example**
Used in spam filtering and medical diagnosis.

---

### 9. Random Variables
Title: Numerical outcomes of random processes
A random variable assigns numerical values to outcomes of an experiment.
Types
- Discrete random variable: countable values.
- Continuous random variable: any value in a range.
**Example**
- Number of heads in coin tosses → discrete.
- Height of a person → continuous.

---

### 10. Probability Distributions
Title: How values are distributed
A distribution describes how probabilities are spread over possible values.
#### 10.1 Discrete distributions
- Bernoulli distribution.
- Binomial distribution.
- Poisson distribution.
#### 10.2 Continuous distributions
- Normal distribution.
- Uniform distribution.
- Exponential distribution.

---

### 11. Normal Distribution
Title: Bell-shaped curve
The normal distribution is one of the most important distributions in statistics.
Properties
- Symmetric.
- Mean = median = mode.
- Bell-shaped curve.
Why important
Many natural and business processes approximately follow a normal distribution.
**Example**
Heights of people often follow a normal pattern.

---

### 12. Sampling
Title: Work with part of the population
A sample is a subset of a population used to make conclusions about the full population.
Why sample?
Studying every person or item may be too expensive or impossible.
Terms
- Population.
- Sample.
- Sampling error.

---

### 13. Sampling Methods
Title: Ways to select data
#### 13.1 Simple random sampling
Every item has equal chance.
#### 13.2 Stratified sampling
Population is divided into groups, then sampled from each.
#### 13.3 Systematic sampling
Choose every nth item.
#### 13.4 Cluster sampling
Select entire groups or clusters.
Why it matters
Good sampling improves representativeness.

---

### 14. Hypothesis Testing
Title: Test assumptions with data
Hypothesis testing is a statistical method used to decide whether there is enough evidence to support a claim.
Steps
1. State null hypothesis H0H_0H0​.
2. State alternative hypothesis H1H_1H1​.
3. Choose significance level.
4. Compute test statistic.
5. Calculate p-value.
6. Make a decision.
**Example**
- H0H_0H0​: a new teaching method has no effect.
- H1H_1H1​: a new teaching method improves results.

---

### 15. Null and Alternative Hypothesis
Title: Competing claims
Null hypothesis H0H_0H0​
Default assumption, usually no effect or no difference.
Alternative hypothesis H1H_1H1​
What we try to find evidence for.
**Example**
- H0H_0H0​: average sales are unchanged.
- H1H_1H1​: average sales have increased.

---

### 16. P-value
Title: Strength of evidence
The p-value tells us how likely the observed result is, assuming the null hypothesis is true.
Interpretation
- Small p-value → strong evidence against H0H_0H0​.
- Large p-value → not enough evidence to reject H0H_0H0​.
Common threshold
0.05 is often used as the significance level.
Important note
A p-value does not tell you the probability that the null hypothesis is true.

---

### 17. Confidence Intervals
Title: Estimate a range
A confidence interval gives a range of plausible values for a population parameter.
**Example**
A 95% confidence interval for mean income may be:
[45000,55000][45000, 55000][45000,55000]
Meaning
We are reasonably confident the true mean lies in this range.

---

### 18. Correlation and Regression Basics
Title: Relationship between variables
Correlation
Measures association between two variables.
Regression
Models how one variable changes with another.
Why important
They help identify relationships and build prediction models.

---

### 19. Statistical Significance
Title: Decide if results are meaningful
A result is statistically significant if it is unlikely to have happened by chance alone under the null hypothesis.
Why it matters
It helps separate real effects from random variation.
Caution
Statistical significance does not always mean practical significance.

---

### 20. Inferential Statistics
Title: Make conclusions beyond the sample
Inferential statistics uses sample data to draw conclusions about a larger population.
Common tools
- Hypothesis tests.
- Confidence intervals.
- Estimation.
- Sampling methods.
**Example**
Using survey data from 1000 users to estimate behavior for all customers.

---

Python Code Examples
Mean, median, and standard deviation
python
import numpy as np


data = ([10, 20, 30, 40, 50])
print((data))
print((data))
print((data))
Probability example
python
p_heads = 1/2
print(p_heads)
Confidence interval idea
python
import  as stats
import numpy as np


sample = ([10, 12, 14, 16, 18])
mean = ()
sem = (sample)
ci = stats.(0.95, len(sample)-1, loc=mean, scale=sem)
print(ci)
Simple hypothesis test
python
from scipy import stats


group1 = [20, 22, 23, 24, 25]
group2 = [30, 32, 31, 33, 35]


t_stat, p_value = _ind(group1, group2)
print(t_stat, p_value)

---

Diagram
flowchart LR
A[Data Sample] --> B[Descriptive Statistics]
B --> C[Probability Analysis]
C --> D[Hypothesis Testing]
D --> E[Confidence Interval]
E --> F[Inference About Population]

---

Quick Formula Sheet
- Mean:
xˉ=∑xin\\bar{x} = \\frac{\\sum x_i}{n}xˉ=n∑xi​​
- Variance:
σ2=∑(xi−xˉ)2n\\sigma^2 = \\frac{\\sum (x_i-\\bar{x})^2}{n}σ2=n∑(xi​−xˉ)2​
- Standard deviation:
σ=σ2\\sigma = \\sqrt{\\sigma^2}σ=σ2​
- Probability:
0≤P(A)≤10 \\leq P(A) \\leq 10≤P(A)≤1
- Conditional probability:
P(A∣B)=P(A∩B)P(B)P(A|B) = \\frac{P(A \\cap B)}{P(B)}P(A∣B)=P(B)P(A∩B)​
- Bayes’ theorem:
P(A∣B)=P(B∣A)P(A)P(B)P(A|B) = \\frac{P(B|A)P(A)}{P(B)}P(A∣B)=P(B)P(B∣A)P(A)​

---

Module 5 Revision Sheet
- Statistics is the science of data analysis and interpretation.
- Descriptive statistics summarize data.
- Mean, median, and mode measure central tendency.
- Range, variance, standard deviation, and IQR measure spread.
- Probability measures uncertainty.
- Conditional probability and Bayes’ theorem are central concepts.
- Sampling helps study a population through a subset.
- Hypothesis testing uses data to evaluate claims.
- Confidence intervals give ranges for population parameters.
- Statistical significance helps judge whether results are likely due to chance.
Practice Drill
1. Define statistics.
2. Differentiate descriptive and inferential statistics.
3. Explain mean, median, and mode.
### 4. What is standard deviation?
5. Define probability.
6. State Bayes’ theorem.
### 7. What is a random variable?
8. Explain the null and alternative hypothesis.
### 9. What is a p-value?
### 10. What is a confidence interval?`,
    quiz: [{"q": "The mean is a measure of…", "options": ["Spread", "Central tendency", "Skewness", "Kurtosis"], "answer": 1, "explanation": "Mean, median, mode measure central tendency."}, {"q": "A p-value below 0.05 typically means…", "options": ["Definitely true hypothesis", "Result unlikely under H0", "No effect", "Sample too small"], "answer": 1, "explanation": "Low p-value → reject the null hypothesis at that threshold."}, {"q": "Correlation measures…", "options": ["Causation", "Linear association", "Model accuracy", "Prediction error"], "answer": 1, "explanation": "Pearson correlation quantifies linear association."}],
    drill: ["Re-read and summarise “Statistics for Data Science” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "dsPlacementModules-m6",
    number: 6,
    title: "SQL and Databases for Data Science",
    emoji: "\ud83d\uddc4\ufe0f",
    summary: "This module explains how data is stored in databases and how to retrieve, filter, combine, and summarize it using SQL. It is essential for data science because most realworld business data lives in databases.\n 1. What is",
    content: `## SQL and Databases for Data Science

This module explains how data is stored in databases and how to retrieve, filter, combine, and summarize it using SQL. It is essential for data science because most real-world business data lives in databases.
### 1. What is a Database?
**Definition**
A database is an organized collection of data that can be stored, managed, and accessed efficiently.
Why it matters
Data science often depends on data stored in business systems, apps, websites, and internal records.
**Example**
A company database may store:
- Customer details.
- Orders.
- Products.
- Payments.

---

### 2. What is SQL?
**Definition**
SQL stands for Structured Query Language. It is used to interact with relational databases.
What SQL can do
- Read data.
- Insert data.
- Update data.
- Delete data.
- Filter records.
- Join tables.
- Summarize data.
**Why SQL is important in data science**
SQL is one of the most useful skills for extracting and preparing data from databases.

---

### 3. Relational Databases
Title: Data in tables
A relational database stores data in tables made of rows and columns.
Terms
- Table: collection of records.
- Row: one record.
- Column: one attribute.
- Primary key: unique identifier.
- Foreign key: field used to connect tables.
**Example**
A customer table may have:
- customer_id
- name
- city
An orders table may have:
- order_id
- customer_id
- product
- amount

---

### 4. SQL Query Structure
Title: Basic query pattern
A simple SQL query looks like this:
sql
SELECT column1, column2
FROM table_name
WHERE condition;
Meaning
- SELECT chooses columns.
- FROM chooses the table.
- WHERE filters rows.

---

### 5. SELECT Statement
Title: Retrieve data
SELECT is used to fetch columns from a table.
sql
SELECT name, age
FROM customers;
**Example**
This query returns only the name and age columns from the customers table.

---

### 6. WHERE Clause
Title: Filter records
WHERE is used to return only rows that satisfy a condition.
sql
SELECT *
FROM customers
WHERE age > 30;
Common operators
- =
- !=
- >
- <
- >=
- <=
- AND
- OR
- NOT

---

### 7. ORDER BY Clause
Title: Sort results
ORDER BY sorts records in ascending or descending order.
sql
SELECT name, salary
FROM employees
ORDER BY salary DESC;
Why useful
Sorting helps identify top values, lowest values, or trends.

---

### 8. LIMIT Clause
Title: Restrict result size
LIMIT returns only a certain number of rows.
sql
SELECT *
FROM sales
LIMIT 10;
Why useful
Helpful when previewing large tables.

---

### 9. DISTINCT Keyword
Title: Remove duplicate values in output
DISTINCT returns only unique values.
sql
SELECT DISTINCT city
FROM customers;
Why important
Useful for finding unique categories.

---

### 10. Aggregate Functions
Title: Summarize data
Aggregate functions calculate one value from many rows.
Common functions
- COUNT()
- SUM()
- AVG()
- MIN()
- MAX()
**Example**
sql
SELECT AVG(salary)
FROM employees;
Why useful
They help summarize large datasets quickly.

---

### 11. GROUP BY Clause
Title: Group rows by category
GROUP BY groups rows with the same value in a column.
sql
SELECT department, AVG(salary)
FROM employees
GROUP BY department;
**Example**
This gives average salary by department.
Why it matters
It is used for category-wise analysis.

---

### 12. HAVING Clause
Title: Filter groups
HAVING filters grouped results.
sql
SELECT department, COUNT(*)
FROM employees
GROUP BY department
HAVING COUNT(*) > 5;
Difference from WHERE
- WHERE filters rows before grouping.
- HAVING filters groups after grouping.

---

### 13. JOINS
Title: Combine tables
Joins are used to combine data from multiple tables based on a related column.
Why important
Real data is usually spread across multiple tables.

---

### 14. INNER JOIN
Title: Matching rows only
An inner join returns only rows that match in both tables.
sql
SELECT , 
FROM customers
INNER JOIN orders
ON _id = _id;
**Example**
Shows customers who have placed orders.

---

### 15. LEFT JOIN
Title: Keep all rows from left table
A left join returns all rows from the left table and matching rows from the right table.
sql
SELECT , 
FROM customers
LEFT JOIN orders
ON _id = _id;
**Example**
Shows all customers, including those with no orders.

---

### 16. RIGHT JOIN
Title: Keep all rows from right table
A right join returns all rows from the right table and matching rows from the left table.

---

### 17. FULL OUTER JOIN
Title: Keep all rows from both tables
A full outer join returns all matching and non-matching rows from both tables.

---

### 18. Subqueries
Title: Query inside a query
A subquery is a query written inside another query.
sql
SELECT name
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
);
Why useful
Subqueries help create advanced filters and comparisons.

---

### 19. Aliases
Title: Give temporary names
Aliases make column or table names shorter and clearer.
sql
SELECT salary AS monthly_salary
FROM employees;
Why useful
Improves readability.

---

### 20. SQL for Data Science
Title: Practical use
In data science, SQL is used to:
- Pull data from databases.
- Clean and filter records.
- Join tables.
- Summarize behavior.
- Prepare analysis-ready datasets.
Example workflow
1. Query raw data.
2. Join customer and transaction tables.
3. Filter relevant records.
4. Aggregate by month or region.
5. Export to Python for analysis.

---

### 21. Common SQL Best Practices
Title: Good habits
- Select only needed columns.
- Use meaningful aliases.
- Check for nulls.
- Use joins carefully.
- Avoid duplicate counts.
- Test queries on small samples first.

---

SQL Code Examples
Basic select
sql
SELECT name, age
FROM customers;
Filter rows
sql
SELECT *
FROM customers
WHERE age > 25;
Sort results
sql
SELECT name, salary
FROM employees
ORDER BY salary DESC;
Count records
sql
SELECT COUNT(*)
FROM orders;
Group by
sql
SELECT city, COUNT(*)
FROM customers
GROUP BY city;
Having
sql
SELECT city, COUNT(*)
FROM customers
GROUP BY city
HAVING COUNT(*) > 10;
Join
sql
SELECT , 
FROM customers c
INNER JOIN orders o
ON _id = _id;
Subquery
sql
SELECT name
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

---

Diagram
flowchart LR
A[Database Tables] --> B[SELECT]
B --> C[WHERE]
C --> D[GROUP BY]
D --> E[HAVING]
E --> F[JOIN]
F --> G[Analysis Ready Data]

---

Quick Formula Sheet
SQL is mostly query-based rather than formula-based, but these ideas matter:
- Count:
COUNT(rows)COUNT(rows)COUNT(rows)
- Average:
AVG=∑valuesnAVG = \\frac{\\sum values}{n}AVG=n∑values​
- Summation:
SUM=∑xiSUM = \\sum x_iSUM=∑xi​

---

Module 6 Revision Sheet
- SQL is used to work with relational databases.
- Tables contain rows and columns.
- SELECT, WHERE, and ORDER BY are basic query tools.
- Aggregate functions summarize data.
- GROUP BY forms groups, and HAVING filters groups.
- Joins combine data from multiple tables.
- Subqueries allow advanced logic.
- SQL is essential for extracting and preparing data in data science.
Practice Drill
1. Define a database.
### 2. What is SQL?
3. Differentiate WHERE and HAVING.
4. Explain GROUP BY with an example.
### 5. What is an inner join?
### 6. What is the use of DISTINCT?
### 7. What do aggregate functions do?
8. Write a query to count rows in a table.
### 9. What is a subquery?
### 10. Why is SQL important in data science?`,
    quiz: [{"q": "GROUP BY is used with…", "options": ["Aggregate functions", "Only SELECT *", "Only ORDER BY", "INSERT"], "answer": 0, "explanation": "GROUP BY groups rows for aggregation."}, {"q": "An INNER JOIN returns…", "options": ["All rows from both tables", "Rows matching in both", "Only left rows", "Only right rows"], "answer": 1, "explanation": "INNER JOIN keeps matching rows only."}, {"q": "A CTE is defined with…", "options": ["WITH", "SELECT INTO", "CASE", "JOIN"], "answer": 0, "explanation": "WITH name AS (...) SELECT ..."}],
    drill: ["Re-read and summarise “SQL and Databases for Data Science” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "dsPlacementModules-m7",
    number: 7,
    title: "Machine Learning Basics for Data Science",
    emoji: "\ud83e\udd16",
    summary: "This module introduces the core machine learning ideas that data scientists use to build predictive and patternfinding systems. It focuses on the most important beginner concepts: supervised learning, unsupervised learni",
    content: `## Machine Learning Basics for Data Science

This module introduces the core machine learning ideas that data scientists use to build predictive and pattern-finding systems. It focuses on the most important beginner concepts: supervised learning, unsupervised learning, model training, evaluation, and the basic logic behind making data-driven predictions.
### 1. What is Machine Learning?
**Definition**
Machine Learning is a branch of computer science where computers learn patterns from data and use those patterns to make predictions or decisions without being explicitly programmed with fixed rules for every case.
**Simple idea**
Instead of writing exact instructions, we let the model learn from examples.
**Example**
If you give a model many examples of emails marked as spam or not spam, it can learn how to classify new emails.
Why it matters in data science
Machine learning helps data scientists move from describing data to predicting future outcomes and automating decisions.

---

### 2. Why Machine Learning is Important
Title: Predictive power from data
Machine learning is useful because it can:
- Predict future values.
- Classify items into categories.
- Detect patterns that are hard to see manually.
- Automate repeated decisions.
- Improve with more data.
**Example**
A business can use machine learning to predict which customers are likely to leave.

---

### 3. Types of Machine Learning
Title: Main learning categories
#### 3.1 Supervised Learning
The model learns from labeled data.
**Examples**
- House price prediction.
- Spam detection.
- Disease diagnosis.
#### 3.2 Unsupervised Learning
The model learns from unlabeled data.
**Examples**
- Customer segmentation.
- PCA.
- Anomaly detection.
#### 3.3 Reinforcement Learning
The model learns by taking actions and receiving rewards or penalties.
**Examples**
- Game agents.
- Robot control.
#### 3.4 Semi-supervised Learning
Uses a small amount of labeled data and a large amount of unlabeled data.

---

### 4. Supervised Learning
Title: Learning with answers
In supervised learning, the training data includes both inputs and correct outputs.
Two main tasks
- Regression: predict a number.
- Classification: predict a class.
**Example**
- Input: size, location, number of rooms.
- Output: house price.
Why useful
It is one of the most common types of machine learning in business and analytics.

---

### 5. Unsupervised Learning
Title: Finding hidden structure
Unsupervised learning uses data without labels.
Main tasks
- Clustering.
- Dimensionality reduction.
- Anomaly detection.
**Example**
A company groups customers based on behavior without knowing the customer types in advance.

---

### 6. Training Data, Features, and Labels
Title: Core model inputs
Features
Input variables used to make predictions.
Labels
Correct outputs in supervised learning.
Training data
The dataset used to teach the model.
**Example**
In house price prediction:
- Features: area, number of rooms, location.
- Label: price.

---

### 7. Train-Test Split
Title: Separate learning from evaluation
A dataset is often split into:
- Training set.
- Test set.
Sometimes a validation set is also used.
Why important
You need separate data to check whether the model works on unseen examples.
Example split
- 80% training
- 20% testing

---

### 8. Model Training
Title: Learning patterns from data
Training means adjusting the model’s internal parameters so it performs well on the training data.
What happens during training
- The model makes predictions.
- The error is calculated.
- Parameters are updated to reduce error.
Goal
Minimize the difference between predicted and actual outputs.

---

### 9. Model Evaluation
Title: Check how well the model works
Evaluation measures how good the model is on test data.
For regression
- MAE
- MSE
- RMSE
- R²
For classification
- Accuracy
- Precision
- Recall
- F1-score
- ROC-AUC
Why important
A model that performs well on training data may still fail on unseen data.

---

### 10. Overfitting and Underfitting
Title: Two common ML problems
Overfitting
The model learns the training data too well, including noise.
Underfitting
The model is too simple and misses the real pattern.
Signs
- Overfitting: high training performance, low test performance.
- Underfitting: poor performance on both training and test data.
How to reduce overfitting
- Use more data.
- Simplify the model.
- Use regularization.
- Use cross-validation.

---

### 11. Bias and Variance
Title: Understanding model error
Bias
Error caused by a model being too simple.
Variance
Error caused by the model being too sensitive to training data.
Tradeoff
A good model balances bias and variance.
**Example**
- High bias: a straight line trying to fit a complex curve.
- High variance: a very flexible model that memorizes every training point.

---

### 12. Regression
Title: Predicting continuous values
Regression is used when the output is a number.
**Examples**
- Predict salary.
- Predict house price.
- Predict sales.
Common regression models
- Linear regression.
- Decision tree regression.
- Random forest regression.

---

### 13. Classification
Title: Predicting categories
Classification is used when the output belongs to a class.
**Examples**
- Spam or not spam.
- Yes or no.
- Fraud or genuine.
Common classification models
- Logistic regression.
- Decision tree classifier.
- KNN.
- SVM.

---

### 14. Clustering
Title: Grouping similar data
Clustering is an unsupervised technique that groups similar records together.
**Example**
A store may cluster customers into groups like:
- Frequent buyers.
- Occasional buyers.
- New buyers.
Common algorithm
- K-Means.

---

### 15. Feature Scaling
Title: Put data on similar scale
Many machine learning algorithms work better when features are scaled.
Two common methods
- Normalization.
- Standardization.
Why it matters
If one feature has large values and another has small values, the large-scale feature may dominate the model.

---

### 16. Cross-Validation
Title: More reliable evaluation
Cross-validation splits the data into multiple parts and tests the model multiple times.
Why useful
It gives a more stable estimate of model performance than a single train-test split.
Common method
- K-fold cross-validation.

---

### 17. Hyperparameters
Title: Settings chosen before training
Hyperparameters are values set before model training.
**Examples**
- Number of neighbors in kNN.
- Number of trees in Random Forest.
- Learning rate in gradient-based models.
Difference from parameters
- Parameters are learned from data.
- Hyperparameters are chosen by the user.

---

### 18. Feature Engineering in ML
Title: Improve model inputs
Feature engineering creates or transforms variables so the model can learn better.
**Examples**
- Extract month from date.
- Create age groups.
- Encode categories.
- Scale numeric values.
Why important
Good features can improve model quality more than complex algorithms.

---

### 19. Model Selection
Title: Choosing the right algorithm
Different problems need different models.
Considerations
- Type of output.
- Dataset size.
- Interpretability.
- Speed.
- Accuracy.
**Example**
- Use linear regression for continuous prediction.
- Use decision trees when interpretability matters.
- Use SVM for strong class separation.

---

### 20. Basic ML Workflow for Data Science
Title: Standard process
1. Define the problem.
2. Collect data.
3. Clean and preprocess data.
4. Select features.
5. Split data.
6. Choose model.
7. Train model.
8. Evaluate model.
9. Tune parameters.
10. Interpret results.
11. Deploy if needed.
Why this matters
Data science professionals often follow this exact process in real projects.

---

Python Code Examples
Train-test split
python
from _selection import train_test_split


X = [[1], [2], [3], [4], [5]]
y = [2, 4, 6, 8, 10]


X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
Linear regression
python
from _model import LinearRegression


model = LinearRegression()
(X_train, y_train)
print((X_test))
Classification example
python
from _model import LogisticRegression


X = [[1, 2], [2, 3], [3, 4], [4, 5]]
y = [0, 0, 1, 1]


clf = LogisticRegression()
(X, y)
print(([[3, 3]]))
K-Means clustering
python
from  import KMeans
import numpy as np


X = ([[1, 2], [1, 3], [8, 8], [9, 9]])


kmeans = KMeans(n_clusters=2, n_init=10, random_state=42)
(X)
print(_)
Standardization
python
from  import StandardScaler
import numpy as np


X = ([[10], [20], [30], [40]])
scaler = StandardScaler()
X_scaled = _transform(X)
print(X_scaled)

---

Diagram
flowchart LR
A[Data] --> B[Preprocess]
B --> C[Feature Selection]
C --> D[Train Model]
D --> E[Evaluate Model]
E --> F{Good?}
F -->|Yes| G[Deploy]
F -->|No| H[Tune or Change Model]
H --> D

---

Quick Formula Sheet
- Mean squared error:
MSE=1n∑i=1n(yi−y^i)2MSE = \\frac{1}{n}\\sum_{i=1}^{n}(y_i-\\hat{y}_i)^2MSE=n1​i=1∑n​(yi​−y^​i​)2
- Accuracy:
Accuracy=TP+TNTP+TN+FP+FNAccuracy = \\frac{TP + TN}{TP + TN + FP + FN}Accuracy=TP+TN+FP+FNTP+TN​
- Standardization:
z=x−μσz = \\frac{x - \\mu}{\\sigma}z=σx−μ​
- Normalization:
x′=x−xminxmax−xminx' = \\frac{x - x_{min}}{x_{max} - x_{min}}x′=xmax​−xmin​x−xmin​​

---

Module 7 Revision Sheet
- Machine learning helps computers learn from data.
- Supervised learning uses labeled data.
- Unsupervised learning uses unlabeled data.
- Regression predicts numbers; classification predicts classes.
- Overfitting and underfitting are major issues.
- Bias and variance explain model error behavior.
- Cross-validation gives more reliable evaluation.
- Hyperparameters are set before training.
- Feature engineering improves model inputs.
- The ML workflow is problem → data → preprocessing → training → evaluation → deployment.
Practice Drill
1. Define machine learning.
2. Differentiate supervised and unsupervised learning.
### 3. What is the difference between regression and classification?
4. Explain overfitting and underfitting.
5. Define bias and variance.
### 6. Why do we use train-test split?
### 7. What is cross-validation?
### 8. What are hyperparameters?
### 9. Why is feature engineering important?
10. Write the basic ML workflow in order.`,
    quiz: [{"q": "Train-test split protects against…", "options": ["Slow training", "Optimistic evaluation", "Missing values", "Duplicate rows"], "answer": 1, "explanation": "Held-out data estimates real generalisation."}, {"q": "A regression target is…", "options": ["Categorical", "Continuous numeric", "Binary only", "Text"], "answer": 1, "explanation": "Regression predicts continuous values."}, {"q": "Which is a classification algorithm?", "options": ["Linear regression", "Logistic regression", "K-means", "PCA"], "answer": 1, "explanation": "Logistic regression classifies into discrete classes."}],
    drill: ["Re-read and summarise “Machine Learning Basics for Data Science” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "dsPlacementModules-m8",
    number: 8,
    title: "Data Science Tools, Communication, and Projects",
    emoji: "\ud83d\udee0\ufe0f",
    summary: "This module covers the practical side of data science: using tools, presenting insights, building dashboards, managing projects, and documenting results. It connects technical work with business communication, which is w",
    content: `## Data Science Tools, Communication, and Projects

This module covers the practical side of data science: using tools, presenting insights, building dashboards, managing projects, and documenting results. It connects technical work with business communication, which is what makes data science useful in real organizations.
### 1. Why Tools Matter in Data Science
**Definition**
Tools are the software and platforms used to collect, clean, analyze, visualize, and present data.
Why they matter
- Save time.
- Improve accuracy.
- Make work reproducible.
- Help teams collaborate.
- Support end-to-end project execution.
**Example**
A data scientist may use Python for analysis, SQL for database queries, and Tableau for dashboards.

---

### 2. Common Data Science Tools
Title: Main tools used in practice
Programming and analysis
- Python
- R
- SQL
Data handling
- Pandas
- NumPy
Visualization
- Matplotlib
- Seaborn
- Plotly
Dashboarding
- Tableau
- Power BI
Development and collaboration
- Jupyter Notebook
- Git
- GitHub
Why this matters
Each tool has a role in the pipeline, from raw data to final insights.

---

### 3. Excel for Data Science
Title: Quick analysis and reporting
Excel is still widely used for:
- Cleaning small datasets.
- Creating quick charts.
- Sorting and filtering data.
- Basic formulas and pivot tables.
Why useful
It is easy to use and common in business teams.
Limitation
It is less suitable for very large datasets or advanced automation.

---

### 4. Tableau and Power BI
Title: Data dashboards and reporting
These tools help create interactive dashboards for decision-makers.
Common uses
- Sales dashboards.
- KPI monitoring.
- Business reporting.
- Trend analysis.
Why important
Not all stakeholders want code or raw tables. Dashboards help communicate insights visually.

---

### 5. Jupyter Notebook
Title: Interactive analysis workspace
Jupyter Notebook allows you to:
- Write code in cells.
- Add text and notes.
- Show charts inline.
- Document your thinking.
Why it matters
It is especially useful for exploratory analysis, prototyping, and teaching.

---

### 6. Git and GitHub
Title: Version control for projects
Git tracks changes in code and GitHub stores and shares repositories.
Why useful
- Keep track of changes.
- Collaborate with others.
- Revert to older versions.
- Share project code.
**Example**
A team can work on the same data science project while keeping code organized and versioned.

---

### 7. Data Communication
Title: Turning analysis into action
Data science is not complete until insights are communicated clearly.
Good communication means
- Explaining the problem.
- Showing the method used.
- Presenting evidence.
- Giving a clear conclusion.
- Recommending actions.
Why it matters
Even a good model has limited value if no one understands the result.

---

### 8. Data Storytelling
Title: Make insights meaningful
Data storytelling means combining data, visuals, and explanation into a clear narrative.
Structure
- Context.
- Problem.
- Insight.
- Evidence.
- Action.
**Example**
Instead of saying “sales dropped,” explain:
- Which region dropped.
- When it happened.
- What the chart shows.
- What the business should do next.

---

### 9. Report Writing
Title: Document findings professionally
A data science report often includes:
- Objective.
- Data sources.
- Cleaning steps.
- Analysis performed.
- Charts and tables.
- Key insights.
- Conclusion and recommendations.
Why important
Reports help stakeholders understand the project without reading code.

---

### 10. Presentation Skills
Title: Share results clearly
When presenting a data science project, explain:
- What problem was solved.
- What data was used.
- What method was used.
- What results were found.
- What business impact exists.
Best practices
- Keep slides simple.
- Use clear charts.
- Avoid too much text.
- Highlight the main message.

---

### 11. Business Problem Solving
Title: Connect data to decisions
Data science should support decision-making.
Typical business questions
- How can sales increase?
- Which customers are likely to leave?
- What product should be recommended?
- Where are losses happening?
Why this matters
A model or dashboard is useful only if it supports an actual decision.

---

### 12. End-to-End Data Science Project
Title: Full project cycle
A complete project usually includes:
1. Define the business problem.
2. Collect data.
3. Clean and preprocess data.
4. Perform EDA.
5. Build features.
6. Apply analysis or modeling.
7. Evaluate results.
8. Create visuals and reports.
9. Present insights.
10. Deploy if needed.
11. Monitor and update.
Why important
This is the most realistic way to understand data science work.

---

### 13. Mini Projects
Title: Practice by doing
Mini projects help build confidence and portfolio strength.
**Examples**
- Sales analysis dashboard.
- Customer segmentation study.
- Student performance analysis.
- Employee attrition analysis.
- House price trend analysis.
- Movie review analysis.
What a mini project should show
- Data cleaning.
- Analysis.
- Visualization.
- Clear conclusion.

---

### 14. Case Studies
Title: Learn from real situations
Case studies show how data science is used in real scenarios.
Common examples
- E-commerce recommendation.
- Fraud detection.
- Healthcare risk prediction.
- Customer churn analysis.
- Demand forecasting.
Why useful
They help students understand how concepts are applied in practice.

---

### 15. Data Ethics in Projects
Title: Responsible project work
Even in reporting and dashboards, ethics matters.
Key points
- Do not hide important limitations.
- Avoid misleading charts.
- Protect sensitive data.
- Be honest about uncertainty.
- Respect privacy.

---

### 16. Reproducibility
Title: Make results repeatable
A good project should be reproducible so others can get the same results.
How to improve reproducibility
- Save code clearly.
- Document steps.
- Use fixed data versions.
- Track assumptions.
- Organize files well.

---

### 17. Portfolio Building
Title: Show your skills
A strong portfolio can include:
- Notebooks.
- Dashboards.
- SQL queries.
- GitHub projects.
- Reports.
- Case studies.
Why important
Employers often evaluate what you can actually build.

---

### 18. Team Collaboration
Title: Working with others
Data science projects often involve:
- Data engineers.
- Analysts.
- Business teams.
- Product managers.
- ML engineers.
Why important
Good communication and collaboration are part of the job.

---

### 19. Project Documentation
Title: Keep your work understandable
Documentation should include:
- Objective.
- Dataset details.
- Assumptions.
- Steps performed.
- Code explanation.
- Final findings.
Why it matters
It helps other people understand and reuse your work.

---

### 20. Final Workflow Summary
Title: Data science in practice
A complete practical workflow is:
- Identify the problem.
- Gather data.
- Clean and prepare data.
- Explore and visualize.
- Analyze or model.
- Communicate findings.
- Build dashboards or reports.
- Deploy if needed.
- Monitor and improve.

---

Python and Tool Practice Ideas
Simple report summary in Python
python
import pandas as pd


df = _csv("")
print(())
print(().sum())
Simple chart
python
import  as plt


(["A", "B", "C"], [20, 35, 30])
("Sales by Category")
()
Group summary
python
summary = ("region")["sales"].sum()
print(summary)

---

Diagram
flowchart LR
A[Problem Definition] --> B[Data Collection]
B --> C[Cleaning]
C --> D[EDA]
D --> E[Analysis]
E --> F[Visualization]
F --> G[Report / Dashboard]
G --> H[Decision Making]

---

Quick Formula Sheet
This module is mostly practical, but a few helpful ideas are:
- Percentage:
partwhole×100\\frac{\\text{part}}{\\text{whole}} \\times 100wholepart​×100
- Growth rate:
new−oldold×100\\frac{new - old}{old} \\times 100oldnew−old​×100
- Average:
xˉ=∑xin\\bar{x} = \\frac{\\sum x_i}{n}xˉ=n∑xi​​

---

Module 8 Revision Sheet
- Data science tools support analysis, visualization, and collaboration.
- Python, SQL, Excel, Tableau, and Power BI are common tools.
- Jupyter Notebook is useful for interactive work.
- Git and GitHub help with version control.
- Data communication is as important as analysis.
- Data storytelling turns findings into action.
- Reports and dashboards help decision-makers.
- Mini projects and case studies build practical skill.
- Reproducibility and documentation are essential.
Practice Drill
### 1. Why are tools important in data science?
2. Differentiate Tableau and Power BI.
### 3. What is the use of Jupyter Notebook?
### 4. Why are Git and GitHub useful?
5. Explain data storytelling.
### 6. What should a good report contain?
### 7. What is an end-to-end data science project?
### 8. Why are mini projects important?
### 9. What is reproducibility?
### 10. Why is ethics important in presentations and reports?`,
    quiz: [{"q": "A dashboard is best for…", "options": ["Static reports", "Interactive KPI monitoring", "Model training", "Data cleaning"], "answer": 1, "explanation": "Dashboards surface KPIs in real time."}, {"q": "A data science project usually starts with…", "options": ["Deployment", "Problem framing", "Model tuning", "Ensembling"], "answer": 1, "explanation": "Frame the business problem before touching data."}, {"q": "Storytelling with data means…", "options": ["Only using charts", "Combining visuals + narrative for decisions", "Skipping analysis", "Only tables"], "answer": 1, "explanation": "Effective communication pairs visuals with narrative."}],
    drill: ["Re-read and summarise “Data Science Tools, Communication, and Projects” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
];
