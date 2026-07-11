import type { CourseModule } from "./courseModuleTypes";

export const mlPlacementModules: CourseModule[] = [
  {
    id: "mlPlacementModules-m1",
    number: 1,
    title: "Introduction to Machine Learning",
    emoji: "\ud83d\ude80",
    summary: "This module builds the base for the entire course. It explains what machine learning is, how it differs from traditional programming, what kinds of ML exist, how an ML workflow works, and how to think about the most comm",
    content: `## Introduction to Machine Learning

This module builds the base for the entire course. It explains what machine learning is, how it differs from traditional programming, what kinds of ML exist, how an ML workflow works, and how to think about the most common issues like overfitting, underfitting, and bias-variance .ac+1
### 1. What is Machine Learning?
**Definition**
Machine Learning is a field of computer science where systems learn patterns from data and improve their performance on a task without being explicitly programmed for every .ac+1
**Simple idea**
Instead of writing fixed rules for every case, you give the system data and it learns the relationship by itself.
Traditional programming vs ML
- Traditional programming: rules + data = output.
- Machine learning: data + output examples = rules/model.
**Example**
If you want to detect spam emails:
- Traditional programming would require hand-written rules like “if subject contains X and links contain Y.”
- ML would learn patterns from many labeled spam and non-spam emails.
**Why ML is useful**
- Handles large and complex data.
- Learns patterns that are hard to code manually.
- Improves with experience/data.

---

### 2. Types of Machine Learning
Title: Main learning paradigms
The standard ML syllabus usually begins by dividing ML into a few major .ac+1
#### 2.1 Supervised Learning
The model learns from labeled data, meaning the input comes with correct output answers.
**Examples**
- Predict house price from house features.
- Classify email as spam or not spam.
#### 2.2 Unsupervised Learning
The model learns from unlabeled data, meaning there is no output label given in advance.
**Examples**
- Group customers into clusters.
- Find hidden structure in data.
#### 2.3 Reinforcement Learning
An agent learns by taking actions and receiving rewards or penalties.
**Examples**
- Game-playing agents.
- Robot navigation.
#### 2.4 Semi-supervised Learning
Uses a small amount of labeled data and a large amount of unlabeled data.
#### 2.5 Self-supervised Learning
The model creates learning signals from the data itself, often used in modern deep learning.
Interview point:
If asked for the main types, start with supervised, unsupervised, and reinforcement .ac+1

---

### 3. ML Workflow
Title: End-to-end process
A standard ML workflow usually follows a sequence like this:codegnan+2
1. Problem definition.
2. Data collection.
3. Data preprocessing.
4. Feature engineering.
5. Model selection.
6. Training.
7. Evaluation.
8. Hyperparameter tuning.
9. Deployment.
10. Monitoring and improvement.
Short explanation
- Problem definition: decide whether it is classification, regression, clustering, etc.
- Data collection: gather relevant data.
- Preprocessing: clean missing values, duplicates, and inconsistencies.
- Feature engineering: create useful input variables.
- Model selection: choose an algorithm.
- Training: fit the model to data.
- Evaluation: test performance.
- Deployment: put model into use.
**Example**
For a loan approval model:
- Input: age, income, credit score, past repayment history.
- Output: approve or reject.
- Workflow: collect data → clean it → train model → test accuracy → deploy.

---

### 4. Data Collection and Data Cleaning
Title: Raw data to usable data
ML models depend heavily on data .ac+1
Data collection
Data can come from:
- Databases.
- APIs.
- Logs.
- Sensors.
- Web scraping.
- Surveys.
Data cleaning
Cleaning removes problems such as:
- Missing values.
- Duplicate rows.
- Outliers.
- Inconsistent formats.
- Incorrect labels.
Why cleaning matters
A model trained on bad data will learn bad patterns.
**Example**
If one column has age values like 25, 26, “twenty-seven,” and blank entries, the model cannot use it properly until cleaned.

---

### 5. Exploratory Data Analysis (EDA)
Title: Understand data before modeling
EDA means examining data to find patterns, distributions, outliers, and relationships before training a model.
Common EDA tasks
- Check mean, median, mode.
- Plot histograms.
- Draw scatter plots.
- Inspect missing values.
- Check correlation between features.
**Why EDA is important**
It helps you:
- Understand the data.
- Detect strange values.
- Choose the right model.
- Decide how to preprocess data.
**Example**
If income distribution is heavily skewed, a log transform may help.

---

### 6. Feature Engineering
Title: Creating useful input variables
Feature engineering means making better input variables from raw data.
**Examples**
- Convert date into day/month/year.
- Extract word count from text.
- Create age group from age.
- Scale numeric features.
Why it matters
Better features often lead to better models than just using raw data.

---

### 7. Math Foundations for ML
Title: Core mathematical ideas
ML relies on a few basic math .ac+2
#### 7.1 Linear Algebra
Used for vectors, matrices, and transformations.
- Vector: ordered list of numbers.
- Matrix: 2D array of numbers.
- Dot product:
a⋅b=∑aibia \\cdot b = \\sum a_i b_ia⋅b=∑ai​bi​
#### 7.2 Probability and Statistics
Used to describe uncertainty and data behavior.
- Mean:
xˉ=∑xin\\bar{x} = \\frac{\\sum x_i}{n}xˉ=n∑xi​​
- Variance:
σ2=∑(xi−xˉ)2n\\sigma^2 = \\frac{\\sum (x_i-\\bar{x})^2}{n}σ2=n∑(xi​−xˉ)2​
- Standard deviation:
σ=σ2\\sigma = \\sqrt{\\sigma^2}σ=σ2​
#### 7.3 Calculus
Used in optimization, especially gradient descent.
- Derivative shows how a function changes.
- Gradient points in steepest increase direction.
#### 7.4 Optimization
Used to minimize loss and improve model performance.

---

### 8. Supervised vs Unsupervised Learning
Title: The biggest ML split
This distinction is central in nearly every ML .ac+1
Aspect
	Supervised
	Unsupervised
	Data
	Labeled
	Unlabeled
	Goal
	Predict target
	Discover structure
	Output
	Class/value
	Clusters/patterns
	Examples
	Regression, classification
	Clustering, PCA
	Example
- Supervised: predict whether a student will pass.
- Unsupervised: group students by study pattern.

---

### 9. Regression vs Classification
Title: Predicting numbers vs classes
Regression
Predicts continuous values.
Examples: house price, temperature, sales.
Classification
Predicts categories/classes.
Examples: spam/not spam, pass/fail, disease/no disease.
Interview rule
- If output is a number → regression.
- If output is a label → classification.

---

### 10. Bias, Variance, Overfitting, Underfitting
Title: Model generalization basics
These are some of the most important theory questions in ML.
Bias
Error due to overly simple assumptions.
- High bias → model misses important patterns.
Variance
Error due to excessive sensitivity to training data.
- High variance → model fits training data too closely.
Underfitting
Model is too simple and performs poorly on training and test data.
Overfitting
Model learns training data too well, including noise, and performs poorly on new data.
Bias-variance tradeoff
A good model balances both:
- Too simple → high bias.
- Too complex → high variance.
**Example**
A straight line trying to fit a highly curved pattern may underfit.

---

### 11. Generalization
Title: Performing well on new data
Generalization means how well a model performs on unseen data.
Good generalization
Model works well not only on training data but also on test/new data.
Poor generalization
Model memorizes training examples but fails on new input.

---

### 12. Model Evaluation Basics
Title: Measure model quality
Evaluation tells you how good the model is. The exact metric depends on the .ac+1
For regression
- MSE
- RMSE
- MAE
- R²
For classification
- Accuracy
- Precision
- Recall
- F1-score
- ROC-AUC
Why evaluation matters
A model may look good on training data but fail in practice unless evaluated properly.

---

### 13. Cross-Validation
Title: Test model reliability
Cross-validation splits data multiple times so the model is tested on different parts of the .ac
Common idea
K-fold cross-validation:
1. Split data into K parts.
2. Train on K-1 parts.
3. Test on the remaining part.
4. Repeat K times.
5. Average the results.
Why it helps
It gives a more reliable performance estimate than a single train/test split.

---

### 14. Practice Summary Diagram
ML learning flow
flowchart LR
A[Data Collection] --> B[Cleaning]
B --> C[EDA]
C --> D[Feature Engineering]
D --> E[Model Choice]
E --> F[Training]
F --> G[Evaluation]
G --> H[Deployment]
H --> I[Monitoring]
This is the normal ML pipeline you should remember for interviews and 

---

Module 1 Code Basics
Here are a few small Python examples to anchor the concepts.
Load and inspect data
python
import pandas as pd


df = _csv("")
print(())
print(())
print(())
Check missing values
python
print(().sum())
Fill missing values
python
df["age"] = df["age"].fillna(df["age"].median())
Split data
python
from _selection import train_test_split


X = ("target", axis=1)
y = df["target"]


X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
These are the kinds of basic Python workflows often used in ML introduction 

---

Module 1 Quick Formula Sheet
- Mean:
xˉ=∑xin\\bar{x} = \\frac{\\sum x_i}{n}xˉ=n∑xi​​
- Variance:
σ2=∑(xi−xˉ)2n\\sigma^2 = \\frac{\\sum (x_i-\\bar{x})^2}{n}σ2=n∑(xi​−xˉ)2​
- Standard deviation:
σ=σ2\\sigma = \\sqrt{\\sigma^2}σ=σ2​
- Dot product:
a⋅b=∑aibia \\cdot b = \\sum a_i b_ia⋅b=∑ai​bi​

---

Module 1 Revision Sheet
- Machine learning means learning patterns from data rather than writing fixed .ac+1
- Main ML types: supervised, unsupervised, and reinforcement .ac+1
- The ML workflow is problem → data → preprocessing → training → evaluation →
- EDA and feature engineering improve model .ac+1
- Bias, variance, overfitting, and underfitting are core model behavior .ac+1
- Evaluation and cross-validation tell you how well the model .ac+1
Practice Drill
1. Define machine learning in one sentence.
2. Differentiate supervised and unsupervised learning.
3. Explain the ML workflow in order.
4. Give one example each of regression and classification.
5. Explain overfitting and underfitting.
6. State the formulas for mean and variance.
7. Write a short explanation of cross-validation.
8. Draw the ML pipeline from data collection to deployment.`,
    quiz: [{"q": "Which best describes Machine Learning?", "options": ["Systems that learn patterns from data", "Hand-coded if/else rules", "Only deep neural networks", "A database system"], "answer": 0, "explanation": "ML systems learn from data instead of being explicitly programmed."}, {"q": "Which is an unsupervised learning task?", "options": ["Predicting house price", "Spam classification", "Customer clustering", "Regression"], "answer": 2, "explanation": "Clustering uses unlabeled data — no target variable."}, {"q": "Overfitting means the model…", "options": ["Underlearns training data", "Memorises noise and fails to generalise", "Has too few parameters", "Never uses validation"], "answer": 1, "explanation": "An overfit model fits noise in training data and generalises poorly."}],
    drill: ["Re-read and summarise “Introduction to Machine Learning” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "mlPlacementModules-m2",
    number: 2,
    title: "Supervised Learning Basics",
    emoji: "\ud83d\udcc8",
    summary: "This module covers the foundation of prediction tasks where the model learns from labeled data. It is one of the most important parts of machine learning because many realworld ML problems are supervised, including price",
    content: `## Supervised Learning Basics

This module covers the foundation of prediction tasks where the model learns from labeled data. It is one of the most important parts of machine learning because many real-world ML problems are supervised, including price prediction, spam detection, and disease classification.
### 1. What is Supervised Learning?
**Definition**
Supervised learning is a type of machine learning where the model learns from input data that already has the correct output label attached to it.
**Simple idea**
You show the model examples with answers, and it learns the mapping from input to output.
**Example**
- Input: house size, number of rooms, location.
- Output: house price.
Why it is called “supervised”
Because the training data is “supervised” by the correct answers.
Main goal
Learn a function:
f(X)→yf(X) \\rightarrow yf(X)→y
where:
- XXX = input features
- yyy = target label/value

---

### 2. Types of Supervised Learning
Title: Two major categories
#### 2.1 Regression
Used when the output is a continuous number.
**Examples**
- House price prediction.
- Salary prediction.
- Temperature prediction.
#### 2.2 Classification
Used when the output is a category or class.
**Examples**
- Spam or not spam.
- Pass or fail.
- Disease present or absent.
Quick difference
- Regression predicts how much.
- Classification predicts which class.

---

### 3. Training Data, Features, and Target
Title: Building blocks of supervised learning
Features
Features are the input variables used to make predictions.
**Examples**
- Age.
- Income.
- Height.
- Number of clicks.
Target
The target is the output we want to predict.
**Examples**
- House price.
- Yes/No label.
- Customer churn.
Training data
The dataset used to teach the model. It contains:
- Feature columns.
- Target column.
Example table
Age
	Income
	Buy Product
	25
	40000
	No
	35
	70000
	Yes
	42
	90000
	Yes
	Here:
- Features = Age, Income.
- Target = Buy Product.

---

### 4. Regression
Title: Predicting continuous values
Regression is used when the output is a real number.
Common examples
- Predicting salary.
- Predicting sales.
- Predicting house price.
Linear regression idea
Linear regression tries to fit a straight line that best matches the data.
Equation
For one variable:
y=mx+by = mx + by=mx+b
For multiple variables:
y=w1x1+w2x2+⋯+wnxn+by = w_1x_1 + w_2x_2 + \\cdots + w_nx_n + by=w1​x1​+w2​x2​+⋯+wn​xn​+b
Where:
- wiw_iwi​ = weights
- bbb = bias
Interpretation
The model learns how much each feature contributes to the final output.

---

### 5. Classification
Title: Predicting classes
Classification is used when the output belongs to a category.
Common examples
- Email spam detection.
- Fraud detection.
- Medical diagnosis.
Binary classification
Only two classes.
- Yes/No.
- True/False.
- Spam/Not spam.
Multiclass classification
More than two classes.
- Dog, cat, horse.
- Red, blue, green.
Multilabel classification
One input can belong to multiple labels at once.

---

### 6. Loss Function
Title: Measuring prediction error
A loss function tells us how far the model’s prediction is from the true answer.
Why it matters
The training goal is to minimize loss.
Regression loss example
Mean Squared Error:
MSE=1n∑i=1n(yi−y^i)2MSE = \\frac{1}{n}\\sum_{i=1}^{n}(y_i-\\hat{y}_i)^2MSE=n1​i=1∑n​(yi​−y^​i​)2
Where:
- yiy_iyi​ = actual value
- y^i\\hat{y}_iy^​i​ = predicted value
Classification loss
Commonly used loss:
- Log loss / cross-entropy loss.
Intuition
- Smaller loss = better prediction.
- Larger loss = worse prediction.

---

### 7. Cost Function
Title: Total error over the dataset
The loss function measures error for one prediction, while the cost function measures the total average error over all training examples.
Simple relation
- Loss = error for one example.
- Cost = average error across many examples.

---

### 8. Evaluation Metrics
Title: How to judge performance
Different tasks need different metrics.
Regression metrics
- MAE: Mean Absolute Error.
- MSE: Mean Squared Error.
- RMSE: Root Mean Squared Error.
- R²: How much variance is explained by the model.
Classification metrics
- Accuracy
- Precision
- Recall
- F1-score
- ROC-AUC

---

### 9. Accuracy, Precision, Recall, F1
Title: Core classification metrics
Accuracy
Accuracy=Correct PredictionsTotal PredictionsAccuracy = \\frac{Correct\\ Predictions}{Total\\ Predictions}Accuracy=Total PredictionsCorrect Predictions​
Precision
Out of all predicted positives, how many were actually positive?
Precision=TPTP+FPPrecision = \\frac{TP}{TP+FP}Precision=TP+FPTP​
Recall
Out of all actual positives, how many did we correctly find?
Recall=TPTP+FNRecall = \\frac{TP}{TP+FN}Recall=TP+FNTP​
F1-score
Harmonic mean of precision and recall:
F1=2×Precision×RecallPrecision+RecallF1 = \\frac{2 \\times Precision \\times Recall}{Precision + Recall}F1=Precision+Recall2×Precision×Recall​
Confusion matrix terms
- TP = True Positive
- TN = True Negative
- FP = False Positive
- FN = False Negative

---

### 10. Confusion Matrix
Title: Prediction breakdown
A confusion matrix shows how many predictions are correct and incorrect in each category.


	Predicted Positive
	Predicted Negative
	Actual Positive
	TP
	FN
	Actual Negative
	FP
	TN
	Why it is useful
It gives a more detailed picture than accuracy alone.
**Example**
In medical diagnosis, missing a real disease case may be more serious than a few false alarms. That is why recall can matter more than accuracy.

---

### 11. Bias-Variance Tradeoff in Supervised Learning
Title: Finding the right complexity
A supervised model must be complex enough to learn patterns but not so complex that it memorizes noise.
High bias
- Simple model.
- Underfits data.
- Poor on training and test data.
High variance
- Overly complex model.
- Fits training data too closely.
- Poor on new data.
Goal
Find a balanced model that generalizes well.

---

### 12. Train, Validation, Test Split
Title: Data separation for fair evaluation
A common supervised learning setup is to split data into three parts.
Train set
Used to train the model.
Validation set
Used to tune parameters and choose the best model.
Test set
Used only for final evaluation.
Typical split
- 70% train
- 15% validation
- 15% test
Or:
- 80% train
- 20% test

---

### 13. Overfitting and Underfitting in Supervised Learning
Title: Two common model problems
Underfitting
Model is too simple and misses the real pattern.
Overfitting
Model is too complex and learns noise.
Signs
- Underfitting: low training performance, low test performance.
- Overfitting: high training performance, low test performance.
How to reduce overfitting
- Use more data.
- Use regularization.
- Reduce model complexity.
- Use cross-validation.
- Prune decision trees.
- Dropout in neural networks.

---

### 14. Supervised Learning Workflow
Title: End-to-end structure
1. Collect labeled data.
2. Clean data.
3. Select features.
4. Split data.
5. Train model.
6. Evaluate model.
7. Tune hyperparameters.
8. Deploy model.

---

Python Code Examples
Linear regression example
python
import numpy as np
from _model import LinearRegression


X = ([[1], [2], [3], [4], [5]])
y = ([2, 4, 6, 8, 10])


model = LinearRegression()
(X, y)


print(([[6]]))
Classification example
python
from _model import LogisticRegression
from _selection import train_test_split
from  import accuracy_score


X = [[1, 2], [2, 3], [3, 3], [4, 5], [5, 5]]
y = [0, 0, 0, 1, 1]


X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4, random_state=42)


clf = LogisticRegression()
(X_train, y_train)
pred = (X_test)


print(accuracy_score(y_test, pred))

---

Diagram
flowchart LR
A[Labeled Data] --> B[Train Model]
B --> C[Predict Output]
C --> D[Compare with Actual]
D --> E[Loss Calculation]
E --> F[Update Model]
F --> B
This is the basic supervised learning loop.

---

Quick Formula Sheet
- Model function:
f(X)→yf(X) \\rightarrow yf(X)→y
- Linear regression:
y=mx+by = mx + by=mx+b
- Multiple regression:
y=w1x1+w2x2+⋯+wnxn+by = w_1x_1 + w_2x_2 + \\cdots + w_nx_n + by=w1​x1​+w2​x2​+⋯+wn​xn​+b
- MSE:
MSE=1n∑i=1n(yi−y^i)2MSE = \\frac{1}{n}\\sum_{i=1}^{n}(y_i-\\hat{y}_i)^2MSE=n1​i=1∑n​(yi​−y^​i​)2
- Accuracy:
TP+TNTP+TN+FP+FN\\frac{TP+TN}{TP+TN+FP+FN}TP+TN+FP+FNTP+TN​
- Precision:
TPTP+FP\\frac{TP}{TP+FP}TP+FPTP​
- Recall:
TPTP+FN\\frac{TP}{TP+FN}TP+FNTP​
- F1:
2PRP+R\\frac{2PR}{P+R}P+R2PR​

---

Module 2 Revision Sheet
- Supervised learning uses labeled data.
- Regression predicts continuous values.
- Classification predicts categories.
- Loss measures error; cost measures total error.
- Accuracy alone is not always enough.
- Precision, recall, and F1 are important classification metrics.
- Train, validation, and test splits help evaluate fairly.
- Overfitting and underfitting are central concerns.
Practice Drill
1. Define supervised learning.
2. Differentiate regression and classification.
3. Explain features and target with an example.
4. Write the equation of multiple linear regression.
5. Define loss function and cost function.
6. Explain accuracy, precision, and recall.
7. Draw and explain a confusion matrix.
8. Explain overfitting in one example.
9. Write a basic Python snippet for regression or classification.
10. Explain train/validation/test split.`,
    quiz: [{"q": "Which metric is inappropriate for regression?", "options": ["MAE", "RMSE", "F1-score", "R²"], "answer": 2, "explanation": "F1-score is a classification metric."}, {"q": "Cross-validation is used to…", "options": ["Deploy models", "Estimate generalisation performance", "Clean data", "Label data"], "answer": 1, "explanation": "CV gives a more reliable estimate of model performance."}, {"q": "A confusion matrix helps evaluate…", "options": ["Regression", "Classification", "Clustering", "Dimensionality reduction"], "answer": 1, "explanation": "It tallies TP/FP/TN/FN for classification."}],
    drill: ["Re-read and summarise “Supervised Learning Basics” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "mlPlacementModules-m3",
    number: 3,
    title: "Linear Models, kNN, Naive Bayes, Decision Trees, and SVM",
    emoji: "\ud83d\udcc9",
    summary: "This module covers the most important classical machine learning algorithms. These are asked often in interviews because they test whether you understand how models work, when to use them, and what their strengths and li",
    content: `## Linear Models, kNN, Naive Bayes, Decision Trees, and SVM

This module covers the most important classical machine learning algorithms. These are asked often in interviews because they test whether you understand how models work, when to use them, and what their strengths and limits are.
### 1. Linear Models
Title: Simple models with strong foundations
Linear models try to represent the relationship between inputs and output using a linear equation.
#### 1.1 Linear Regression
Used for predicting continuous values.
Equation:
y=w1x1+w2x2+⋯+wnxn+by = w_1x_1 + w_2x_2 + \\cdots + w_nx_n + by=w1​x1​+w2​x2​+⋯+wn​xn​+b
Where:
- xix_ixi​ = input features
- wiw_iwi​ = weights
- bbb = bias
- yyy = predicted output
Intuition
Each feature contributes to the result based on its weight.
**Example**
If house price depends on size and number of rooms, linear regression can estimate the price.
Pros
- Simple.
- Fast.
- Easy to interpret.
Cons
- Works best when relationships are roughly linear.
- Not ideal for complex patterns.

---

#### 1.2 Logistic Regression
Used for classification, especially binary classification.
Equation:
p=11+e−zp = \\frac{1}{1 + e^{-z}}p=1+e−z1​
where:
z=w1x1+w2x2+⋯+wnxn+bz = w_1x_1 + w_2x_2 + \\cdots + w_nx_n + bz=w1​x1​+w2​x2​+⋯+wn​xn​+b
Output
The model gives a probability between 0 and 1.
**Example**
- Spam detection.
- Disease detection.
- Pass/fail prediction.
Why “regression” in the name?
Because it still uses a linear combination of inputs, but applies a sigmoid function to turn the output into a probability.

---

2. k-Nearest Neighbors (kNN)
Title: Predict based on nearby examples
kNN is a simple, instance-based algorithm.
Idea
To predict the class or value of a new point, look at the kkk closest data points in the training set.
How it works
1. Choose kkk.
2. Measure distance from the new point to all training points.
3. Select the nearest kkk points.
4. For classification, use majority vote.
5. For regression, use average value.
Common distance measure
Euclidean distance:
d=(x2−x1)2+(y2−y1)2d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}d=(x2​−x1​)2+(y2​−y1​)2​
**Example**
If k=3k=3k=3 and 2 neighbors belong to class A while 1 belongs to class B, predict class A.
Pros
- Simple.
- Easy to understand.
- Good for small datasets.
Cons
- Slow for large datasets.
- Sensitive to scaling.
- Needs careful choice of kkk.
Trick
Always normalize features before using kNN, because distance depends on scale.

---

### 3. Naive Bayes
Title: Probability-based classification
Naive Bayes uses Bayes’ theorem and assumes features are independent.
Bayes’ theorem
P(A∣B)=P(B∣A)P(A)P(B)P(A|B)=\\frac{P(B|A)P(A)}{P(B)}P(A∣B)=P(B)P(B∣A)P(A)​
Intuition
Update probability of a class based on observed features.
Why “naive”?
Because it assumes all features are independent, which is often not perfectly true.
Common types
- Gaussian Naive Bayes.
- Multinomial Naive Bayes.
- Bernoulli Naive Bayes.
**Example**
Used in:
- Spam filtering.
- Text classification.
- Sentiment analysis.
Pros
- Fast.
- Works well for text data.
- Simple and effective.
Cons
- Independence assumption is unrealistic.
- Performance may drop if features are highly correlated.

---

### 4. Decision Trees
Title: Rule-based splitting
A decision tree splits data into branches based on feature conditions.
Structure
- Root node
- Decision nodes
- Leaf nodes
Idea
At each node, the model asks a question like:
- Is age > 30?
- Is income high?
- Is temperature low?
Then it splits the data based on the answer.
**Example**
For loan approval:
- If credit score is high → approve.
- If credit score is low → reject.
- If uncertain → check income or past history.
Splitting criteria
- Gini impurity.
- Entropy / information gain.
Gini impurity
Gini=1−∑pi2Gini = 1 - \\sum p_i^2Gini=1−∑pi2​
Entropy
Entropy=−∑pilog⁡2piEntropy = -\\sum p_i \\log_2 p_iEntropy=−∑pi​log2​pi​
Pros
- Easy to interpret.
- Handles both numerical and categorical features.
- No need for feature scaling.
Cons
- Can overfit easily.
- Small changes in data can change the tree.

---

### 5. Support Vector Machine (SVM)
Title: Best separating boundary
SVM tries to find the best hyperplane that separates classes with the maximum margin.
**Key idea**
Among all possible separating lines or planes, choose the one that gives the widest gap between classes.
Terms
- Hyperplane: decision boundary.
- Margin: distance from boundary to nearest points.
- Support vectors: closest points that define the margin.
Linear SVM
Used when data can be separated by a straight boundary.
Kernel trick
Used when data is not linearly separable.
Common kernels:
- Linear.
- Polynomial.
- RBF (Radial Basis Function).
Pros
- Strong performance on medium-sized datasets.
- Works well in high-dimensional spaces.
Cons
- Can be slow on large datasets.
- Needs good parameter tuning.

---

Model Comparison Table
Model
	Type
	Strength
	Weakness
	Linear Regression
	Regression
	Simple and interpretable
	Poor for complex patterns
	Logistic Regression
	Classification
	Fast and stable
	Linear decision boundary
	kNN
	Both
	Very simple
	Slow, sensitive to scale
	Naive Bayes
	Classification
	Great for text
	Independence assumption
	Decision Tree
	Both
	Easy to explain
	Overfits easily
	SVM
	Classification
	Strong boundary separation
	Harder to tune
	________________


How to Choose the Right Model
- Use linear regression for continuous output.
- Use logistic regression for binary classification.
- Use kNN for small datasets and simple tasks.
- Use Naive Bayes for text-heavy classification.
- Use decision trees when interpretability matters.
- Use SVM for strong class separation and medium-sized data.

---

Code Examples
Linear regression
python
from _model import LinearRegression
import numpy as np


X = ([[1], [2], [3], [4]])
y = ([2, 4, 6, 8])


model = LinearRegression()
(X, y)
print(([[5]]))
Logistic regression
python
from _model import LogisticRegression


X = [[1, 2], [2, 3], [3, 4], [4, 5]]
y = [0, 0, 1, 1]


clf = LogisticRegression()
(X, y)
print(([[3, 3]]))
kNN
python
from  import KNeighborsClassifier


X = [[1, 1], [2, 2], [3, 3], [8, 8]]
y = [0, 0, 0, 1]


knn = KNeighborsClassifier(n_neighbors=3)
(X, y)
print(([[2.5, 2.5]]))
Naive Bayes
python
from _bayes import GaussianNB


X = [[1, 20], [2, 25], [3, 30], [8, 80]]
y = [0, 0, 0, 1]


nb = GaussianNB()
(X, y)
print(([[4, 35]]))
Decision tree
python
from  import DecisionTreeClassifier


X = [[1, 1], [2, 2], [3, 3], [8, 8]]
y = [0, 0, 0, 1]


tree = DecisionTreeClassifier()
(X, y)
print(([[4, 4]]))
SVM
python
from  import SVC


X = [[1, 1], [2, 2], [3, 3], [8, 8]]
y = [0, 0, 0, 1]


svm = SVC(kernel='linear')
(X, y)
print(([[4, 4]]))

---

Diagram
flowchart LR
A[Input Features] --> B[Linear Model]
A --> C[kNN]
A --> D[Naive Bayes]
A --> E[Decision Tree]
A --> F[SVM]
B --> G[Prediction]
C --> G
D --> G
E --> G
F --> G

---

Quick Formula Sheet
- Linear regression:
y=w1x1+⋯+wnxn+by = w_1x_1 + \\cdots + w_nx_n + by=w1​x1​+⋯+wn​xn​+b
- Logistic sigmoid:
p=11+e−zp = \\frac{1}{1 + e^{-z}}p=1+e−z1​
- Bayes theorem:
P(A∣B)=P(B∣A)P(A)P(B)P(A|B)=\\frac{P(B|A)P(A)}{P(B)}P(A∣B)=P(B)P(B∣A)P(A)​
- Gini impurity:
1−∑pi21 - \\sum p_i^21−∑pi2​
- Entropy:
−∑pilog⁡2pi-\\sum p_i \\log_2 p_i−∑pi​log2​pi​
- Euclidean distance:
(x2−x1)2+(y2−y1)2\\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}(x2​−x1​)2+(y2​−y1​)2​

---

Module 3 Revision Sheet
- Linear regression predicts continuous values.
- Logistic regression predicts class probabilities.
- kNN uses nearest neighbors and distance.
- Naive Bayes is probability-based and works well for text.
- Decision trees split data using feature-based rules.
- SVM finds the best separating hyperplane.
- Decision trees use impurity or entropy to split.
Practice Drill
1. Differentiate linear regression and logistic regression.
2. Explain kNN in simple words.
3. State Bayes’ theorem.
4. Explain why Naive Bayes is called “naive.”
5. Define entropy and Gini impurity.
6. Explain the idea of SVM margin.
7. Compare decision trees and SVM.
8. Write one Python example for any one model.
9. Explain when feature scaling is important.
10. Pick the best model for a text classification problem.`,
    quiz: [{"q": "Logistic regression outputs…", "options": ["Continuous values", "Probabilities via sigmoid", "Cluster ids", "Trees"], "answer": 1, "explanation": "It uses the sigmoid to produce class probabilities."}, {"q": "kNN classification is based on…", "options": ["Bayes rule", "Distance to nearest neighbours", "Gradient descent", "Kernel trick"], "answer": 1, "explanation": "kNN classifies by majority vote among the k nearest points."}, {"q": "The kernel trick in SVM lets you…", "options": ["Reduce data size", "Work in higher-dim space without explicit mapping", "Skip training", "Use only linear boundaries"], "answer": 1, "explanation": "Kernels compute inner products in a transformed space implicitly."}],
    drill: ["Re-read and summarise “Linear Models, kNN, Naive Bayes, Decision Trees, and SVM” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "mlPlacementModules-m4",
    number: 4,
    title: "Unsupervised Learning",
    emoji: "\ud83d\udcc8",
    summary: "This module covers learning from unlabeled data, where the model tries to discover hidden structure, patterns, or groups without being given correct answers in advance. Standard machine learning syllabi include unsupervi",
    content: `## Unsupervised Learning

This module covers learning from unlabeled data, where the model tries to discover hidden structure, patterns, or groups without being given correct answers in advance. Standard machine learning syllabi include unsupervised learning topics such as clustering, dimensionality reduction, and related pattern-discovery .ac+1
### 1. What is Unsupervised Learning?
**Definition**
Unsupervised learning is a machine learning approach in which the model is trained on data without target labels and must identify patterns, structure, or relationships on its .ac+1
**Simple idea**
You give the model only inputs, and it tries to find natural groupings or useful compressed representations.
**Example**
Suppose you have customer data with age, spending, and visit frequency, but no labels like “premium” or “basic.” The model can still group similar customers together.
Why it matters
Unsupervised learning is useful when:
- Labels are unavailable.
- Labels are expensive to create.
- You want to explore data before building a predictive model.

---

### 2. Main Goals of Unsupervised Learning
Title: What the model tries to learn
Unsupervised learning usually aims to do one or more of the following:
- Find clusters or groups.
- Reduce the number of features.
- Detect unusual points.
- Discover patterns and associations.
Example use cases
- Customer segmentation.
- Market basket analysis.
- Image compression.
- Anomaly detection.

---

### 3. Types of Unsupervised Learning
Title: Common categories
#### 3.1 Clustering
Grouping similar data points into clusters.
**Examples**
- Grouping customers by buying behavior.
- Grouping documents by topic.
#### 3.2 Dimensionality Reduction
Reducing the number of variables while keeping important information.
**Examples**
- PCA for visualization.
- Compressing high-dimensional data.
#### 3.3 Anomaly Detection
Finding unusual or rare observations.
**Examples**
- Fraud detection.
- Network intrusion detection.
#### 3.4 Association Rule Learning
Finding relationships between items.
**Examples**
- Customers who buy bread also buy butter.
- Recommendation systems in retail.

---

### 4. Clustering
Title: Grouping similar points
Clustering is the process of dividing data into groups so that points in the same cluster are more similar to each other than to points in other clusters.
Intuition
If you plot data on a graph, nearby points often belong to the same cluster.
Real-world example
A retail store might cluster customers based on:
- Monthly spending.
- Number of visits.
- Product preferences.
Why clustering is useful
- Customer segmentation.
- Image segmentation.
- Document grouping.
- Pattern discovery.

---

### 5. K-Means Clustering
Title: The most common clustering method
K-Means is one of the simplest and most widely used clustering algorithms.
Idea
The algorithm divides data into kkk clusters and places each point into the nearest cluster center.
Steps
1. Choose the number of clusters kkk.
2. Initialize kkk centroids.
3. Assign each point to the nearest centroid.
4. Recompute centroids.
5. Repeat until clusters stop changing.
Objective function
K-Means minimizes the sum of squared distances from points to their cluster centroid:
J=∑i=1k∑x∈Ci∥x−μi∥2J = \\sum_{i=1}^{k} \\sum_{x \\in C_i} \\|x - \\mu_i\\|^2J=i=1∑k​x∈Ci​∑​∥x−μi​∥2
Where:
- CiC_iCi​ = cluster iii
- μi\\mu_iμi​ = centroid of cluster iii
Pros
- Simple.
- Fast.
- Easy to implement.
Cons
- Must choose kkk in advance.
- Sensitive to initial centroid selection.
- Works best when clusters are roughly spherical.

---

### 6. Hierarchical Clustering
Title: Clusters as a tree
Hierarchical clustering builds clusters step by step and represents them as a tree-like structure called a dendrogram.
Two types
- Agglomerative: start with individual points and merge clusters.
- Divisive: start with one cluster and split it.
Dendrogram
A diagram showing how clusters merge or split at different levels.
When useful
- When you want to see the full grouping structure.
- When the number of clusters is not known beforehand.
Pros
- Does not require choosing kkk at the start.
- Easy to visualize.
Cons
- Can be slow on large datasets.
- Sensitive to distance measure and linkage method.

---

### 7. DBSCAN
Title: Density-based clustering
DBSCAN groups points that are packed closely together and marks isolated points as noise.
Key ideas
- Points in dense regions belong to the same cluster.
- Sparse regions are treated as outliers.
Important terms
- Epsilon (ε\\varepsilonε): neighborhood radius.
- MinPts: minimum number of points to form a dense region.
Pros
- Detects arbitrary-shaped clusters.
- Handles noise well.
- Does not require the number of clusters in advance.
Cons
- Sensitive to parameter choice.
- Struggles when cluster densities vary a lot.

---

### 8. Dimensionality Reduction
Title: Fewer features, same information
Dimensionality reduction reduces the number of input variables while preserving as much useful information as possible.
Why it is important
- Makes visualization easier.
- Reduces computation.
- Can help remove noise.
- Can reduce overfitting.
**Example**
A dataset with 100 features may be reduced to 2 or 3 components for visualization.

---

### 9. Principal Component Analysis (PCA)
Title: Most important dimensionality reduction method
PCA transforms the original features into new features called principal components.
Idea
The first principal component captures the maximum variance in the data. The second captures the next maximum variance, and so on.
Key properties
- Principal components are orthogonal.
- They are ordered by variance explained.
Why use PCA
- Data compression.
- Visualization.
- Noise reduction.
Limitation
PCA is linear and may not capture complex nonlinear structure.

---

### 10. Variance and Explained Variance
Title: Information retained by components
Variance
Variance measures how much data spreads out.
Explained variance
The amount of original data variance captured by a principal component.
**Example**
If the first two principal components explain 95% of variance, then the data can often be represented well in 2 dimensions.

---

### 11. Anomaly Detection
Title: Detecting unusual observations
Anomaly detection finds points that do not fit the normal pattern.
**Examples**
- Fraud transactions.
- Faulty machines.
- Suspicious network traffic.
Types of anomalies
- Point anomaly: a single unusual point.
- Contextual anomaly: unusual only in a certain context.
- Collective anomaly: a group of points that is unusual together.
Why important
Anomalies often indicate important events, errors, or threats.

---

### 12. Association Rule Learning
Title: Finding item relationships
Association rule learning discovers patterns like:
- If A happens, B is likely to happen.
**Example**
Market basket analysis:
- If a customer buys bread and peanut butter, they may also buy jelly.
Common metrics
- Support.
- Confidence.
- Lift.
Support
How frequently an itemset appears in the dataset.
Confidence
How often the rule is true when the condition occurs.
Lift
Measures how much more likely the consequent is given the antecedent.

---

### 13. Evaluation in Unsupervised Learning
Title: Measuring unsupervised results
Since there are no labels, evaluation is often more difficult than in supervised learning.
Common approaches
- Visual inspection.
- Silhouette score.
- Inertia for K-Means.
- Domain knowledge.
- Cluster stability.
Silhouette score
Measures how well points fit within their own cluster compared to other clusters.

---

### 14. Unsupervised Learning Workflow
Title: Standard process
1. Collect unlabeled data.
2. Clean and preprocess data.
3. Scale features if needed.
4. Choose method: clustering, PCA, anomaly detection, etc.
5. Fit the model.
6. Evaluate structure or cluster quality.
7. Interpret results.

---

Code Examples
K-Means
python
from  import KMeans
import numpy as np


X = ([[1, 2], [1, 4], [2, 3], [8, 8], [9, 8], [8, 9]])


kmeans = KMeans(n_clusters=2, random_state=42, n_init=10)
(X)


print(_)
print(_centers_)
PCA
python
from  import PCA
import numpy as np


X = ([[2, 4, 1], [3, 5, 2], [4, 6, 3], [5, 7, 4]])


pca = PCA(n_components=2)
X_reduced = _transform(X)


print(X_reduced)
print(_variance_ratio_)
DBSCAN
python
from  import DBSCAN
import numpy as np


X = ([[1, 2], [1, 3], [2, 2], [8, 8], [8, 9], [25, 25]])


db = DBSCAN(eps=1.5, min_samples=2)
labels = _predict(X)


print(labels)

---

Diagram
flowchart LR
A[Unlabeled Data] --> B[Preprocessing]
B --> C[Choose Method]
C --> D[Clustering]
C --> E[PCA]
C --> F[Anomaly Detection]
C --> G[Association Rules]
D --> H[Patterns]
E --> H
F --> H
G --> H

---

Quick Formula Sheet
- K-Means objective:
J=∑i=1k∑x∈Ci∥x−μi∥2J = \\sum_{i=1}^{k} \\sum_{x \\in C_i} \\|x - \\mu_i\\|^2J=i=1∑k​x∈Ci​∑​∥x−μi​∥2
- Euclidean distance:
d=∑(xi−yi)2d = \\sqrt{\\sum (x_i-y_i)^2}d=∑(xi​−yi​)2​
- Support:
Support=Frequency of itemsetTotal transactionsSupport = \\frac{\\text{Frequency of itemset}}{\\text{Total transactions}}Support=Total transactionsFrequency of itemset​
- Confidence:
Confidence=Support(A∪B)Support(A)Confidence = \\frac{\\text{Support}(A \\cup B)}{\\text{Support}(A)}Confidence=Support(A)Support(A∪B)​
- Lift:
Lift=ConfidenceSupport(B)Lift = \\frac{Confidence}{Support(B)}Lift=Support(B)Confidence​

---

Module 4 Revision Sheet
- Unsupervised learning uses unlabeled data.
- Clustering groups similar points.
- K-Means is simple but needs kkk in advance.
- Hierarchical clustering creates a tree of clusters.
- DBSCAN finds dense regions and detects noise.
- PCA reduces dimensions while preserving variance.
- Anomaly detection finds rare or unusual points.
- Association rules discover item relationships.
Practice Drill
1. Define unsupervised learning.
2. Differentiate clustering and classification.
3. Explain K-Means with steps.
4. Define centroid.
### 5. What is a dendrogram?
6. Explain PCA in simple language.
7. Define anomaly detection with one example.
8. State support, confidence, and lift.
### 9. Why is evaluation harder in unsupervised learning?
10. Give one real-world use of clustering.`,
    quiz: [{"q": "K-means minimises…", "options": ["Log loss", "Within-cluster variance", "Entropy", "Margin"], "answer": 1, "explanation": "K-means minimises the sum of squared distances to centroids."}, {"q": "PCA is a technique for…", "options": ["Classification", "Dimensionality reduction", "Clustering", "Regression"], "answer": 1, "explanation": "PCA projects data onto principal components to reduce dimensions."}, {"q": "Hierarchical clustering produces…", "options": ["A dendrogram", "A confusion matrix", "A ROC curve", "A decision tree"], "answer": 0, "explanation": "Agglomerative clustering yields a dendrogram of merges."}],
    drill: ["Re-read and summarise “Unsupervised Learning” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "mlPlacementModules-m5",
    number: 5,
    title: "Ensemble Methods and Feature Engineering",
    emoji: "\ud83c\udf32",
    summary: "This module explains how to improve model performance by combining multiple models and by creating better input features. In standard machine learning syllabi, ensemble methods, feature engineering, model selection, and ",
    content: `## Ensemble Methods and Feature Engineering

This module explains how to improve model performance by combining multiple models and by creating better input features. In standard machine learning syllabi, ensemble methods, feature engineering, model selection, and tuning are common advanced topics after the classical 
### 1. What Are Ensemble Methods?
**Definition**
Ensemble methods combine predictions from multiple models to produce a stronger and more reliable final prediction.
Core idea
A single model may be weak or unstable, but a group of models can perform better together.
Why they work
Different models make different mistakes. Combining them often reduces error and improves generalization.
Real-world analogy
It is similar to asking several experts instead of one person, then combining their opinions.

---

### 2. Types of Ensemble Methods
Title: Main ensemble families
#### 2.1 Bagging
Bagging means Bootstrap Aggregating.
- Train multiple models on different bootstrap samples of data.
- Combine their predictions by voting or averaging.
Example: Random Forest.
#### 2.2 Boosting
Boosting trains models sequentially, where each new model tries to correct the mistakes of the previous one.
Examples: AdaBoost, Gradient Boosting, XGBoost.
#### 2.3 Stacking
Stacking combines predictions from multiple base models using another model called a meta-learner.
#### 2.4 Voting
Voting combines predictions from several models directly.
- Hard voting: majority class vote.
- Soft voting: average probabilities.

---

### 3. Bagging
Title: Reduce variance
Bagging is mainly used to reduce variance and improve stability.
How it works
1. Create multiple random samples from the training data with replacement.
2. Train one model on each sample.
3. Combine predictions.
Why it helps
Because each model sees slightly different data, the final prediction becomes less sensitive to noise.
**Example**
Random Forest is a bagging-based method built from many decision trees.
Pros
- Reduces overfitting.
- Works well with unstable models like decision trees.
Cons
- More computational cost.
- Less interpretable than a single model.

---

### 4. Boosting
Title: Reduce bias and improve accuracy
Boosting focuses on building a strong learner from weak learners.
How it works
- Train one model.
- Find mistakes.
- Train the next model to focus more on the hard cases.
- Repeat.
Why it helps
It gradually improves performance by correcting previous errors.
**Examples**
- AdaBoost
- Gradient Boosting
- XGBoost
Pros
- Often very accurate.
- Powerful on structured/tabular data.
Cons
- Sensitive to noise.
- Can overfit if not tuned well.

---

### 5. Stacking
Title: Combine models with a meta-model
Stacking uses several different models and then learns how to combine their outputs.
**Example**
Base models:
- Logistic regression
- Decision tree
- SVM
Meta-model:
- Another classifier that takes their predictions as input.
Why useful
Different models may capture different patterns, and stacking learns the best way to use them.

---

### 6. Random Forest
Title: Bagging of decision trees
Random Forest is one of the most popular ensemble methods.
How it works
- Build many decision trees.
- Each tree is trained on a bootstrap sample.
- At each split, only a random subset of features is considered.
- Final output is obtained by majority vote or averaging.
Why it is strong
It reduces overfitting compared to a single tree and gives more stable predictions.
Pros
- Good accuracy.
- Handles nonlinear patterns.
- Works with many types of data.
Cons
- Harder to interpret than a single tree.
- Larger models can be slower.

---

### 7. Gradient Boosting
Title: Add models step by step
Gradient boosting builds trees one after another, where each new tree tries to correct the residual errors of the previous trees.
Idea
Instead of learning the whole problem at once, the model keeps improving gradually.
Why it is useful
It often gives very high performance on structured data.
Common variants
- Gradient Boosting Machine
- XGBoost
- LightGBM
- CatBoost

---

### 8. Feature Engineering
Title: Make raw data more useful
Feature engineering means transforming raw data into better variables that help the model learn more effectively.
Why it matters
In many ML problems, better features improve performance more than changing the algorithm.
Common feature engineering tasks
- Handling missing values.
- Encoding categorical variables.
- Scaling numerical variables.
- Creating interaction terms.
- Extracting date/time features.
- Text preprocessing.
- Binning continuous variables.

---

### 9. Feature Types
Title: Different kinds of input variables
#### 9.1 Numerical features
Values represented as numbers.
Examples: age, income, salary.
#### 9.2 Categorical features
Values belonging to categories.
Examples: gender, city, product type.
#### 9.3 Ordinal features
Categorical features with order.
Examples: low, medium, high.
#### 9.4 Text features
Words, sentences, documents.
#### 9.5 Time-based features
Date, hour, weekday, month.

---

### 10. Encoding Categorical Variables
Title: Convert categories into numbers
ML models usually need numeric inputs.
One-hot encoding
Creates a separate binary column for each category.
**Example**
Color = Red, Blue, Green
Becomes:
- Red = 1, 0, 0
- Blue = 0, 1, 0
- Green = 0, 0, 1
Label encoding
Assigns each category a number.
**Example**
Red = 0, Blue = 1, Green = 2
When to use
- One-hot encoding: nominal categories.
- Label encoding: ordinal categories or tree-based models in some cases.

---

### 11. Feature Scaling
Title: Put features on similar scale
Feature scaling makes numerical features comparable in range.
Why important
Algorithms like kNN, SVM, and gradient-based models are sensitive to feature scale.
Common methods
- Standardization:
z=x−μσz = \\frac{x - \\mu}{\\sigma}z=σx−μ​
- Normalization:
x′=x−xminxmax−xminx' = \\frac{x - x_{min}}{x_{max} - x_{min}}x′=xmax​−xmin​x−xmin​​
**Example**
Income values may be in thousands, while age is around 0–100. Without scaling, income may dominate.

---

### 12. Handling Missing Values
Title: Missing data strategies
Common methods
- Remove rows.
- Remove columns.
- Fill with mean/median/mode.
- Use predictive imputation.
- Add missing indicator.
**Example**
If age is missing, fill it with median age.

---

### 13. Interaction Features
Title: Combine variables
Interaction features are created by combining two or more features.
**Example**
- Age × Income
- Distance × Frequency
- Area × Number of rooms
Why useful
Sometimes the relationship between variables matters more than each variable alone.

---

### 14. Polynomial Features
Title: Capture nonlinearity
Polynomial features are created by adding powers or combinations of variables.
**Example**
For feature xxx, create:
- xxx
- x2x^2x2
- x3x^3x3
Why useful
Helps linear models capture curved relationships.

---

### 15. Text Feature Engineering
Title: Turning words into numbers
Common steps:
- Lowercasing.
- Removing punctuation.
- Stop word removal.
- Stemming or lemmatization.
- Tokenization.
- TF-IDF or bag of words.
TF-IDF idea
Words that are frequent in one document but rare across all documents get higher importance.

---

### 16. Model Selection and Tuning
Title: Choosing the best setup
Feature engineering is often combined with model selection.
Important ideas
- Try multiple models.
- Use cross-validation.
- Tune hyperparameters.
- Compare with the right metric.
Hyperparameters
Values set before training, such as:
- Number of trees.
- Depth of tree.
- K in kNN.
- Learning rate.

---

Code Examples
Random Forest
python
from  import RandomForestClassifier


X = [[1, 2], [2, 3], [3, 4], [8, 8], [9, 9]]
y = [0, 0, 0, 1, 1]


rf = RandomForestClassifier(n_estimators=100, random_state=42)
(X, y)
print(([[4, 4]]))
Gradient Boosting
python
from  import GradientBoostingClassifier


gb = GradientBoostingClassifier(random_state=42)
(X, y)
print(([[4, 4]]))
One-hot encoding
python
import pandas as pd


df = pd.DataFrame({"color": ["red", "blue", "green"]})
encoded = _dummies(df, columns=["color"])
print(encoded)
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
A[Raw Data] --> B[Cleaning]
B --> C[Encoding]
C --> D[Scaling]
D --> E[Feature Engineering]
E --> F[Model Training]
F --> G[Ensemble Methods]
G --> H[Improved Prediction]

---

Quick Formula Sheet
- Standardization:
z=x−μσz = \\frac{x - \\mu}{\\sigma}z=σx−μ​
- Normalization:
x′=x−xminxmax−xminx' = \\frac{x - x_{min}}{x_{max} - x_{min}}x′=xmax​−xmin​x−xmin​​
- Random Forest idea:
Final Prediction=vote/average of many trees\\text{Final Prediction} = \\text{vote/average of many trees}Final Prediction=vote/average of many trees
- Bagging:
Aggregate predictions from bootstrap samples\\text{Aggregate predictions from bootstrap samples}Aggregate predictions from bootstrap samples

---

Module 5 Revision Sheet
- Ensemble methods combine multiple models.
- Bagging reduces variance.
- Boosting reduces bias and improves accuracy.
- Stacking uses a meta-model to combine outputs.
- Random Forest is a bagging-based tree ensemble.
- Feature engineering improves model input quality.
- Encoding and scaling are basic preprocessing steps.
- Good features often matter as much as good algorithms.
Practice Drill
1. Define ensemble learning.
2. Differentiate bagging and boosting.
3. Explain Random Forest in simple words.
### 4. What is stacking?
### 5. Why is feature engineering important?
6. Differentiate one-hot encoding and label encoding.
7. State the formula for standardization.
8. Explain why scaling is important for kNN and SVM.
9. Give one example of an interaction feature.
10. Explain TF-IDF in one paragraph.`,
    quiz: [{"q": "Bagging reduces mainly…", "options": ["Bias", "Variance", "Training time", "Feature count"], "answer": 1, "explanation": "Bagging averages many models to reduce variance."}, {"q": "Boosting builds models…", "options": ["Independently in parallel", "Sequentially, each fixing prior errors", "Randomly", "Without weights"], "answer": 1, "explanation": "Boosting weights hard examples and adds weak learners sequentially."}, {"q": "One-hot encoding is used for…", "options": ["Numeric scaling", "Categorical variables", "Missing values", "Regularisation"], "answer": 1, "explanation": "It converts categories into binary indicator columns."}],
    drill: ["Re-read and summarise “Ensemble Methods and Feature Engineering” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "mlPlacementModules-m6",
    number: 6,
    title: "Neural Networks and Deep Learning Basics",
    emoji: "\ud83e\udde0",
    summary: "This module explains the foundation of deep learning, starting from the basic idea of a neuron and moving to multilayer neural networks, training, backpropagation, and common architectures like CNNs and RNNs. It is a maj",
    content: `## Neural Networks and Deep Learning Basics

This module explains the foundation of deep learning, starting from the basic idea of a neuron and moving to multilayer neural networks, training, backpropagation, and common architectures like CNNs and RNNs. It is a major part of modern machine learning syllabi and usually follows classical ML models and feature .ac+1
### 1. What is a Neural Network?
**Definition**
A neural network is a machine learning model inspired by the structure of the human brain, made of interconnected units called neurons that process information and learn patterns from data.
Core idea
Each neuron receives inputs, applies weights, adds a bias, passes the result through an activation function, and produces an output.
**Example**
A neural network can learn to:
- Identify handwritten digits.
- Classify images.
- Predict customer churn.

---

### 2. Artificial Neuron
Title: Building block of a network
An artificial neuron takes inputs and produces an output.
Mathematical form
z=w1x1+w2x2+⋯+wnxn+bz = w_1x_1 + w_2x_2 + \\cdots + w_nx_n + bz=w1​x1​+w2​x2​+⋯+wn​xn​+b
a=f(z)a = f(z)a=f(z)
Where:
- xix_ixi​ = inputs
- wiw_iwi​ = weights
- bbb = bias
- fff = activation function
- aaa = output
Intuition
The neuron learns how strongly each input should matter.

---

### 3. Activation Functions
Title: Add nonlinearity
Activation functions decide whether a neuron should “fire” and introduce nonlinearity into the model.
Why needed
Without activation functions, the network would behave like a simple linear model no matter how many layers it has.
Common activation functions
#### 3.1 Sigmoid
σ(x)=11+e−x\\sigma(x) = \\frac{1}{1+e^{-x}}σ(x)=1+e−x1​
- Output range: 0 to 1.
- Used in binary classification output layers.
#### 3.2 Tanh
tanh⁡(x)\\tanh(x)tanh(x)
- Output range: -1 to 1.
- Centered around zero.
#### 3.3 ReLU
f(x)=max⁡(0,x)f(x) = \\max(0, x)f(x)=max(0,x)
- Very common in hidden layers.
- Simple and efficient.
#### 3.4 Softmax
Used for multi-class classification.
softmax(zi)=ezi∑jezjsoftmax(z_i)=\\frac{e^{z_i}}{\\sum_j e^{z_j}}softmax(zi​)=∑j​ezj​ezi​​
Practical note
ReLU is often preferred in hidden layers because it helps deep networks train faster.

---

### 4. Network Layers
Title: How neurons are arranged
A neural network usually has:
- Input layer.
- Hidden layers.
- Output layer.
Input layer
Receives raw data features.
Hidden layers
Perform internal computation and feature extraction.
Output layer
Produces final prediction.
**Example**
For image classification:
- Input layer: pixel values.
- Hidden layers: detect edges, shapes, patterns.
- Output layer: predicted class.

---

### 5. Feedforward Network
Title: Information moves forward
A feedforward neural network sends data from input to output in one direction only.
Structure
Input → Hidden layer(s) → Output
Why important
It is the simplest neural network architecture and a base for more advanced models.

---

### 6. Loss Function in Neural Networks
Title: Measure prediction error
The loss function tells the network how wrong its prediction is.
Regression
Common loss: Mean Squared Error.
Classification
Common loss: Cross-entropy loss.
Goal
Training tries to minimize the loss.

---

### 7. Gradient Descent
Title: Find better weights
Gradient descent is an optimization algorithm used to update weights and reduce loss.
Idea
Move the parameters in the direction that reduces error.
**Formula**
θ=θ−α∇J(θ)\\theta = \\theta - \\alpha \\nabla J(\\theta)θ=θ−α∇J(θ)
Where:
- θ\\thetaθ = parameters
- α\\alphaα = learning rate
- ∇J(θ)\\nabla J(\\theta)∇J(θ) = gradient of the loss
Learning rate
Controls the step size during updates.
- Too small → slow training.
- Too large → unstable training.

---

### 8. Backpropagation
Title: How neural networks learn
Backpropagation is the process of calculating gradients of the loss with respect to each weight and updating the weights to reduce error.
Idea
- Forward pass: make prediction.
- Compute loss.
- Backward pass: send error backward.
- Update weights.
Why it matters
Backpropagation is the core learning mechanism in deep neural networks.

---

### 9. Epoch, Batch, and Iteration
Title: Training terms
Epoch
One complete pass through the entire training dataset.
Batch
A small subset of the training data used at one time.
Iteration
One update step using one batch.
**Example**
If a dataset has 1000 samples and batch size is 100:
- 1 epoch = 10 iterations.

---

### 10. Underfitting and Overfitting in Neural Networks
Title: Common training problems
Underfitting
Network is too simple or not trained enough.
Overfitting
Network memorizes training data and fails on new data.
Ways to reduce overfitting
- More data.
- Dropout.
- Regularization.
- Early stopping.
- Data augmentation.

---

### 11. Regularization
Title: Control model complexity
Regularization discourages overly complex models.
L2 regularization
Adds penalty on large weights:
Losstotal=Loss+λ∑w2Loss_{total} = Loss + \\lambda \\sum w^2Losstotal​=Loss+λ∑w2
L1 regularization
Adds penalty based on absolute weight values:
Losstotal=Loss+λ∑∣w∣Loss_{total} = Loss + \\lambda \\sum |w|Losstotal​=Loss+λ∑∣w∣
Why useful
Helps reduce overfitting.

---

### 12. Dropout
Title: Randomly ignore neurons during training
Dropout temporarily removes some neurons during training to prevent the network from relying too heavily on certain paths.
Why useful
It improves generalization.
Intuition
The network learns more robust patterns instead of memorizing specific combinations.

---

### 13. Vanishing and Exploding Gradients
Title: Training difficulties in deep networks
Vanishing gradient
Gradients become extremely small, so earlier layers learn very slowly.
Exploding gradient
Gradients become too large, causing unstable updates.
Solutions
- Better activation functions like ReLU.
- Proper initialization.
- Batch normalization.
- Gradient clipping.

---

### 14. Convolutional Neural Networks (CNNs)
Title: Best for image data
CNNs are specialized neural networks designed for grid-like data such as images.
Main idea
They use filters to detect patterns like edges, textures, and shapes.
Common layers
- Convolution layer.
- Pooling layer.
- Flatten layer.
- Fully connected layer.
Why powerful
CNNs reduce the number of parameters and are very effective for vision tasks.

---

### 15. Recurrent Neural Networks (RNNs)
Title: Best for sequence data
RNNs are designed for sequential data such as text, time series, and speech.
**Key idea**
They keep a memory of previous inputs.
**Example**
- Predict next word in a sentence.
- Forecast stock prices.
- Analyze time-dependent signals.
Limitation
Basic RNNs struggle with long-term dependencies.

---

### 16. LSTM and GRU
Title: Improved sequence models
LSTM
Long Short-Term Memory networks are designed to remember information over longer sequences.
GRU
Gated Recurrent Unit is a simpler version of LSTM with fewer gates.
Why used
They help solve the vanishing gradient problem in sequence learning.

---

### 17. Deep Learning
Title: Many-layer neural networks
Deep learning refers to neural networks with multiple hidden layers that learn hierarchical representations from data.
Hierarchical learning
- First layers learn simple patterns.
- Middle layers learn medium-level patterns.
- Later layers learn complex structures.
Applications
- Image recognition.
- Speech recognition.
- NLP.
- Recommendation systems.

---

Code Examples
Simple neural network in Keras
python
from .models import Sequential
from .layers import Dense


model = Sequential([
    Dense(8, activation='relu', input_shape=(4,)),
    Dense(4, activation='relu'),
    Dense(1, activation='sigmoid')
])


(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
Training example
python
import numpy as np


X = ([[1,2,3,4], [2,3,4,5], [3,4,5,6], [4,5,6,7]])
y = ([0, 0, 1, 1])


(X, y, epochs=10, batch_size=2)
CNN example
python
from .layers import Conv2D, MaxPooling2D, Flatten


cnn = Sequential([
    Conv2D(32, (3,3), activation='relu', input_shape=(28,28,1)),
    MaxPooling2D((2,2)),
    Flatten(),
    Dense(64, activation='relu'),
    Dense(10, activation='softmax')
])

---

Diagram
flowchart LR
A[Input Layer] --> B[Hidden Layer 1]
B --> C[Hidden Layer 2]
C --> D[Output Layer]
D --> E[Loss]
E --> F[Backpropagation]
F --> G[Weight Update]
G --> B

---

Quick Formula Sheet
- Neuron output:
z=∑wixi+bz = \\sum w_ix_i + bz=∑wi​xi​+b
a=f(z)a = f(z)a=f(z)
- Sigmoid:
σ(x)=11+e−x\\sigma(x)=\\frac{1}{1+e^{-x}}σ(x)=1+e−x1​
- ReLU:
f(x)=max⁡(0,x)f(x)=\\max(0,x)f(x)=max(0,x)
- Softmax:
ezi∑jezj\\frac{e^{z_i}}{\\sum_j e^{z_j}}∑j​ezj​ezi​​
- Gradient descent:
θ=θ−α∇J(θ)\\theta = \\theta - \\alpha \\nabla J(\\theta)θ=θ−α∇J(θ)
- L2 regularization:
Losstotal=Loss+λ∑w2Loss_{total} = Loss + \\lambda \\sum w^2Losstotal​=Loss+λ∑w2

---

Module 6 Revision Sheet
- Neural networks learn from interconnected neurons.
- Activation functions add nonlinearity.
- Feedforward networks move information from input to output.
- Gradient descent minimizes loss.
- Backpropagation computes gradients for weight updates.
- Dropout and regularization help reduce overfitting.
- CNNs are best for images.
- RNNs, LSTM, and GRU are used for sequential data.
Practice Drill
1. Define a neural network.
2. Explain the role of activation functions.
3. Differentiate sigmoid, ReLU, and softmax.
### 4. What is backpropagation?
5. Explain epoch, batch, and iteration.
6. Define vanishing gradient.
### 7. Why is dropout used?
### 8. What are CNNs used for?
9. Differentiate RNN and LSTM.
10. Write the formula for one neuron.`,
    quiz: [{"q": "Which activation is common in hidden layers?", "options": ["Sigmoid", "Softmax", "ReLU", "Linear"], "answer": 2, "explanation": "ReLU is the standard hidden-layer activation for deep nets."}, {"q": "Backpropagation uses…", "options": ["Random search", "Chain rule of calculus", "Genetic algorithms", "Bayesian sampling"], "answer": 1, "explanation": "Gradients flow backward using the chain rule."}, {"q": "A CNN is particularly good for…", "options": ["Time series only", "Image data", "SQL queries", "Tabular finance"], "answer": 1, "explanation": "CNNs exploit spatial locality — ideal for images."}],
    drill: ["Re-read and summarise “Neural Networks and Deep Learning Basics” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
  {
    id: "mlPlacementModules-m7",
    number: 7,
    title: "Deployment, MLOps Basics, Ethics, and Project Workflow",
    emoji: "\ud83d\udea2",
    summary: "This module explains what happens after a machine learning model is built: how to deploy it, monitor it, maintain it, and use it responsibly. It also covers MLOps, which connects machine learning with software engineerin",
    content: `## Deployment, MLOps Basics, Ethics, and Project Workflow

This module explains what happens after a machine learning model is built: how to deploy it, monitor it, maintain it, and use it responsibly. It also covers MLOps, which connects machine learning with software engineering practices so models can be updated and managed in the real world.
### 1. What is Model Deployment?
**Definition**
Model deployment is the process of making a trained machine learning model available for real-world use so it can receive inputs and return predictions.
Why deployment matters
A model is only useful if people or systems can actually use it.
**Example**
- A spam classifier deployed inside an email service.
- A house price predictor deployed on a website.
- A fraud detection model used by a bank.
Common deployment forms
- Web app.
- API service.
- Mobile app.
- Embedded system.
- Batch prediction pipeline.

---

### 2. Deployment Workflow
Title: From model to product
A typical deployment process includes:
1. Train the model.
2. Validate the model.
3. Save the model.
4. Build an inference pipeline.
5. Expose the model through an API or application.
6. Test in production-like environment.
7. Deploy to production.
8. Monitor performance.
9. Retrain if needed.
Important idea
Deployment is not the end of the ML project. It is the beginning of continuous monitoring and improvement.

---

### 3. Model Serialization
Title: Saving the trained model
Serialization means saving a trained model to a file so it can be loaded later without retraining.
Common formats
- Pickle.
- Joblib.
- ONNX.
- TensorFlow SavedModel.
**Example**
A model trained today can be saved and used tomorrow in a web application.

---

### 4. Inference
Title: Using the model to predict
Inference is the process of feeding new data into a trained model to obtain a prediction.
**Example**
If a user enters details into a loan app:
- Input goes to the model.
- Model outputs approve/reject.
Types of inference
- Real-time inference: prediction happens instantly.
- Batch inference: predictions are generated for many records at once.

---

### 5. APIs in ML Deployment
Title: Connect model and application
An API allows other applications to send data to the model and receive predictions.
**Example**
A REST API might accept:
- Age
- Income
- Credit score
Then return:
- Loan approved or not approved
**Why APIs are useful**
- Easy integration with apps.
- Reusable across platforms.
- Helps separate frontend and model logic.

---

### 6. Batch vs Real-Time Prediction
Title: Two common prediction modes
Real-time prediction
- Immediate response.
- Used in chatbots, fraud checks, recommendation systems.
Batch prediction
- Process a large set of inputs together.
- Used in daily reports, large-scale scoring, periodic updates.
Choosing between them
- Use real-time when speed matters.
- Use batch when scale and cost efficiency matter.

---

### 7. Monitoring Models
Title: Watch model health after deployment
Once deployed, models can drift or become less accurate over time.
What to monitor
- Prediction accuracy.
- Latency.
- Error rate.
- Input data distribution.
- Output distribution.
- System uptime.
Why monitoring is important
Real-world data changes, user behavior changes, and model performance may degrade.

---

### 8. Data Drift and Concept Drift
Title: Why deployed models fail
Data drift
The input data changes over time.
**Example**
Customer income patterns change due to economic conditions.
Concept drift
The relationship between input and output changes.
**Example**
The behavior that once indicated fraud may no longer indicate fraud.
Why this matters
Even a good model can become outdated if the world changes.

---

### 9. Retraining
Title: Updating the model
Retraining means training the model again using new data.
When retraining is needed
- Performance drops.
- Data distribution changes.
- Business rules change.
- New features become available.
Retraining strategies
- Periodic retraining.
- Trigger-based retraining.
- Continuous learning pipelines.

---

### 10. MLOps Basics
Title: ML operations for production
MLOps is the practice of managing the machine learning lifecycle using engineering and operational best practices.
**Why MLOps matters**
It helps teams build models that are:
- Reproducible.
- Deployable.
- Monitorable.
- Maintainable.
Core MLOps components
- Version control.
- Data versioning.
- Experiment tracking.
- Model registry.
- CI/CD for ML.
- Monitoring and alerting.
- Automated retraining.

---

### 11. Version Control in ML
Title: Track changes properly
ML projects involve:
- Code.
- Data.
- Features.
- Models.
- Parameters.
Why version control matters
It helps answer:
- Which data was used?
- Which code created this model?
- Which parameters produced this result?

---

### 12. Experiment Tracking
Title: Record training results
Experiment tracking stores details like:
- Dataset version.
- Hyperparameters.
- Accuracy.
- Loss values.
- Training time.
- Model version.
Why useful
It helps compare experiments and reproduce results.

---

### 13. CI/CD for ML
Title: Automated delivery pipeline
CI/CD means Continuous Integration and Continuous Deployment.
In ML context
- Automatically test code.
- Validate data pipelines.
- Train models.
- Deploy models if checks pass.
Benefit
Reduces manual work and makes deployment more reliable.

---

### 14. Model Registry
Title: Store approved models
A model registry is a central place to store, track, and manage trained models.
Why useful
- Keeps model versions organized.
- Helps choose the right model for deployment.
- Supports rollback if something breaks.

---

### 15. Ethics in Machine Learning
Title: Responsible AI use
Machine learning systems can affect people’s lives, so ethics is essential.
Main ethical concerns
- Bias.
- Fairness.
- Privacy.
- Transparency.
- Accountability.
- Misuse of data.
**Example**
A hiring model trained on biased historical data may unfairly reject qualified applicants.

---

### 16. Bias and Fairness
Title: Prevent unfair outcomes
Bias in ML can come from:
- Biased training data.
- Poor feature choices.
- Historical inequality.
- Unbalanced class distribution.
Fairness goal
The model should not systematically disadvantage any group without a valid reason.
**Example**
A loan model should not treat applicants unfairly based on irrelevant sensitive attributes.

---

### 17. Privacy and Security
Title: Protect data and systems
Privacy concerns
Models may learn sensitive information from data.
Security concerns
- Data poisoning.
- Model theft.
- Adversarial examples.
- Unauthorized access.
Good practices
- Data anonymization.
- Access control.
- Encryption.
- Secure APIs.
- Audit logs.

---

### 18. Explainability
Title: Understand model decisions
Explainability means understanding why the model made a certain prediction.
Why important
- Builds trust.
- Helps debugging.
- Supports compliance in sensitive domains.
Examples of explainable methods
- Feature importance.
- Decision trees.
- SHAP.
- LIME.

---

### 19. ML Project Workflow
Title: End-to-end project structure
A machine learning project usually follows this workflow:
1. Define the problem.
2. Gather data.
3. Clean data.
4. Perform EDA.
5. Engineer features.
6. Split data.
7. Train baseline model.
8. Evaluate models.
9. Tune hyperparameters.
10. Select final model.
11. Deploy model.
12. Monitor and retrain.
Why this matters
Interviewers often ask you to explain a complete ML project, not just the algorithm.

---

### 20. Mini Project Example
Title: Customer churn prediction
Problem
Predict whether a customer will leave a service.
Inputs
- Usage frequency.
- Account age.
- Payment history.
- Support tickets.
Output
- Churn.
- No churn.
Workflow
- Collect customer data.
- Clean missing values.
- Encode categories.
- Train classification model.
- Evaluate precision and recall.
- Deploy through API.
- Monitor drift and retrain monthly.

---

Code Examples
Save a model
python
import joblib
(model, "")
Load a model
python
loaded_model = ("")
Simple API idea with Flask
python
from flask import Flask, request, jsonify


app = Flask(__name__)


@("/predict", methods=["POST"])
def predict():
    data = 
    prediction = loaded_([data["features"]])
    return jsonify({"prediction": ()})
Basic monitoring check
python
import numpy as np


baseline_mean = 50
current_mean = ([52, 55, 54, 53])


if abs(current_mean - baseline_mean) > 5:
    print("Possible drift detected")

---

Diagram
flowchart LR
A[Train Model] --> B[Validate Model]
B --> C[Save Model]
C --> D[Deploy API]
D --> E[Monitor]
E --> F{Performance Drop?}
F -->|Yes| G[Retrain]
F -->|No| H[Continue]
G --> B

---

Quick Formula Sheet
- No major new math is central here, but these ideas matter:
Accuracy=TP+TNTP+TN+FP+FN\\text{Accuracy} = \\frac{TP + TN}{TP + TN + FP + FN}Accuracy=TP+TN+FP+FNTP+TN​
Drift=change in data or relationships over time\\text{Drift} = \\text{change in data or relationships over time}Drift=change in data or relationships over time

---

Module 7 Revision Sheet
- Deployment makes the model usable in real-world applications.
- Inference is the prediction step on new data.
- Batch and real-time prediction are the two main serving modes.
- Monitoring checks performance after deployment.
- Data drift changes inputs; concept drift changes input-output relationships.
- MLOps manages the full ML lifecycle.
- Ethics includes fairness, privacy, transparency, and accountability.
- A good ML project needs deployment and retraining, not just training.
Practice Drill
1. Define model deployment.
2. Differentiate batch and real-time inference.
### 3. What is model serialization?
4. Explain data drift with an example.
### 5. What is concept drift?
6. Define MLOps.
### 7. Why is experiment tracking important?
8. Explain fairness in machine learning.
### 9. What is model explainability?
10. Write the steps of an end-to-end ML project.`,
    quiz: [{"q": "Model drift refers to…", "options": ["Slow inference", "Data/behaviour changing over time", "GPU heat", "Feature scaling"], "answer": 1, "explanation": "Real-world data distribution shifts away from training."}, {"q": "A/B testing helps you…", "options": ["Debug syntax", "Compare model versions with users", "Encode features", "Encrypt data"], "answer": 1, "explanation": "A/B tests compare two variants on live traffic."}, {"q": "Which is an MLOps concern?", "options": ["CSS themes", "CI/CD for models", "Login forms", "SEO tags"], "answer": 1, "explanation": "MLOps automates model deployment, monitoring and retraining."}],
    drill: ["Re-read and summarise “Deployment, MLOps Basics, Ethics, and Project Workflow” in your own words (max 6 bullet points).", "Write flashcards for every bolded term in the module.", "Solve at least 5 practice problems related to the module topics.", "Explain the module to a friend in under 5 minutes.", "Attempt the module quiz twice and target 100% on the second try."],
  },
];
