# KickStats — Technical Documentation & Interview Preparation Guide

This guide is designed to serve as a deep-dive reference for technical interviews. It explains the design decisions, data pipeline architecture, machine learning models, and optimization strategies implemented in the **KickStats World Cup 2026 Command Center** project.

---

## 📖 Table of Contents
1. [System Architecture & Data Flow](#1-system-architecture--data-flow)
2. [Data Pipeline & Feature Engineering](#2-data-pipeline--feature-engineering)
3. [Unsupervised Learning: Player Clustering](#3-unsupervised-learning-player-clustering)
4. [Supervised Learning: Match Outcome Models](#4-supervised-learning-match-outcome-models)
5. [Overfitting Analysis & Model Optimization](#5-overfitting-analysis--model-optimization)
6. [UI Architecture & Frontend Design](#6-ui-architecture--frontend-design)
7. [Behavioral & Technical Interview Questions](#7-behavioral--technical-interview-questions)

---

## 1. System Architecture & Data Flow

KickStats integrates historical tournament records, EA Sports FC 25 player ratings, and real-world Transfermarkt career stats into a unified presentation layer.

```
+-------------------------------------------------------------+
|                         RAW DATA                            |
|  - results.csv (Historical international match details)     |
|  - wc2026_squads.csv (Participating country rosters)       |
|  - male_players.csv (EA Sports FC 25 attributes)            |
|  - appearances.csv & players.csv (Transfermarkt statistics) |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|                      DATA PIPELINE                          |
|  1. generate_fc25_ratings.py: Maps rosters to FC25 stats    |
|  2. build_profiles.py: Merges rosters, FC25, & Transfermarkt|
|  3. build_team_profiles.py: Aggregates team-level averages  |
|  4. cluster_players.py: Runs KMeans unsupervised profiling  |
|  5. data_prep.py: Precomputes rolling match features        |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|                       ML MODELS                             |
|  - model.pkl: Optimized Match Predictor (XGBoost)           |
|  - lineup_outcome_model.pkl: Lineup Outcome (XGBoost)       |
|  - lineup_goals_model.pkl: Total Goals Regressor (GBR)      |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|                   STREAMLIT DASHBOARD                       |
|  - Match Predictor | Lineup Simulator | Player Scout        |
|  - Cluster Visualizations | Top Charts & Insights           |
+-------------------------------------------------------------+
```

---

## 2. Data Pipeline & Feature Engineering

### Player Profiling (`build_profiles.py`)
Player records from raw squad files are merged with FC 25 attributes and Transfermarkt career stats (total goals, assists, minutes, market value).
*   **Fuzzy Name Matching:** To handle variations in player name spellings across sources, the pipeline uses the `rapidfuzz` library's `WRatio` scorer with an empirical matching threshold of `78`.
*   **Imputation Strategy:** Missing FC 25 attributes are imputed using position-specific medians (e.g., matching a midfielder's missing passing stat with the median passing score of midfielders) before falling back to global medians, preserving physical profiles.

### Team Profiling (`build_team_profiles.py`)
Team-level aggregates are built to create static features for the teams, including:
*   Squad averages (Overall, Shooting, Passing, Defending, Pace, Dribbling, Physicality).
*   Tactical metrics (Star rating based on max player OVR, Goalkeeper rating, and Squad depth based on standard deviation of OVR).

### Match Feature Precomputation (`data_prep.py`)
Precomputes rolling historical features for every international match to train the models.
*   **Features Tracked:** Win rate, average goals scored (GF), average goals conceded (GA), goal difference, and recent form (points accumulated over the last 5 games).
*   **Expanding vs. Rolling Window:**
    *   *Baseline Issue:* Lifetime cumulative statistics were calculated since the start of the dataset (1872). A team's win rate in 1910 has zero correlation with their strength in 2026.
    *   *Optimized Solution:* Replaced with a **30-match rolling window** tracking only recent form.
*   **Sample Weighting:**
    *   **Recency weight:** Calculated using an exponential decay function: $w_{recency} = e^{-\Delta t / (365 \times 5)}$, where $\Delta t$ is the number of days between the match date and the max date.
    *   **Tournament weight:** Matches are weighted based on importance (World Cup = 3.0, Continental Tournament = 2.0, Friendlies = 1.0).
    *   **Total Weight:** $w_{sample} = w_{recency} \times w_{tournament}$.

---

## 3. Unsupervised Learning: Player Clustering

The player clustering system (`cluster_players.py`) uses **K-Means clustering** to partition players based on career statistics: `total_goals`, `total_assists`, `total_minutes_played`, `avg_goals_per_game`, and `avg_assists_per_game`.

*   **Pre-Processing:** Standardizes features using a `StandardScaler` to ensure zero mean and unit variance, preventing the large magnitude of `total_minutes_played` from dominating the distance calculations.
*   **Cluster Label Mapping:** The algorithm runs with $K=4$ clusters. Rather than outputting arbitrary integers (0, 1, 2, 3), the script analyzes the resulting cluster centroids to assign human-readable tactical labels:
    1.  **Clinical Striker:** Centroid with the highest average goals per game.
    2.  **Playmaker:** Centroid with the highest average assists per game among the remaining clusters.
    3.  **Workhorse:** Centroid with the highest total minutes played among the remaining clusters.
    4.  **Rotation Player:** The final cluster (exhibits low overall minutes and contribution).

---

## 4. Supervised Learning: Match Outcome Models

KickStats trains three distinct supervised machine learning models:

### 1. Match Outcome Classifier (`model.pkl`)
*   **Task:** Multi-class classification (Home Win = 2, Draw = 1, Away Win = 0).
*   **Model:** `XGBClassifier` (Extreme Gradient Boosting).
*   **Inputs:** Home and away rolling stats (win rates, avg goals, form, goal difference, H2H rate).
*   **Training Details:** Trained directly with the precomputed `sample_weight` array, forcing the model to prioritize high-stakes, recent matches.

### 2. Lineup Outcome Classifier (`lineup_outcome_model.pkl`)
*   **Task:** Multi-class classification (Home Win, Draw, Away Win) based on starting lineup attributes.
*   **Inputs:** Average stats of selected lineups, goalkeeper OVR, star player OVR, and historical win rates.
*   **Model:** `XGBClassifier`.

### 3. Lineup Goals Regressor (`lineup_goals_model.pkl`)
*   **Task:** Continuous regression (Total Goals scored by both teams in the match).
*   **Model:** `GradientBoostingRegressor`.

---

## 5. Overfitting Analysis & Model Optimization

During the project review, we identified three critical flaws that caused the baseline models to overfit:

### Flaw A: Cumulative Lifetime Averages
*   *Detail:* Tracking statistics over 100+ years diluted modern form and introduced ancient training noise.
*   *Fix:* Changed feature tracking to a **30-match rolling window**.

### Flaw B: Discarded Sample Weights due to SMOTE
*   *Detail:* The baseline code balanced classes using SMOTE. Because SMOTE resampled the dataset, the `sample_weight` array could not align with the resampled training rows. The training script silently discarded `sample_weight` and trained on synthesized class-imbalance noise.
*   *Fix:* Removed SMOTE and utilized XGBoost's native sample weight parameter (`sample_weight=w_train`), prioritizing real, high-importance matches.

### Flaw C: High Model Complexity
*   *Detail:* Tree depth was set to `6` and estimators to `400`. For tabular datasets of this size, this allowed trees to memorize specific match records.
*   *Fix:* Reduced `max_depth` to `3` or `4` and `n_estimators` to `150`, while adding learning rate decay.

### Results of Optimization:
*   **Match Predictor Validation Accuracy:** Increased from **53.75% to 55.01%**.
*   **Lineup Predictor Validation Accuracy:** Increased from **50.08% to 56.03%** (+5.95% absolute improvement).

---

## 6. UI Architecture & Frontend Design

*   **Framework:** Streamlit is used for frontend structure.
*   **Custom Styling (`style.css`):** Overrides default Streamlit elements with modern CSS, featuring a dark pitch-themed layout, glowing glassmorphism containers, neon-blue labels, and HSL customized colors.
*   **Responsive Player Cards:** Built using HTML/CSS string injection inside Streamlit containers. Positional groups (GK, DEF, MID, FWD) are color-coded (Gold, Cyan, Emerald, Red) with customized borders based on OVR tier.
*   **Reliable Image Loading:** Utilizes the **UI Avatars API** (`https://ui-avatars.com/api/`) as a fallback for missing player photos to ensure a polished UI without broken image icons.

---

## 7. Behavioral & Technical Interview Questions

Here is how you can discuss the design, pipeline, and machine learning components of this project in a tech interview:

### Q1: "Walk me through a challenging problem you solved in this project."
> **Sample Answer:** 
> "A key challenge was that our baseline Lineup Predictor had low test accuracy (50.1%). I audited the training script and discovered two major issues: data leakage and training misalignment. First, the model merged historical matches (from 2010 onwards) with static 2026 player ratings. Second, the pipeline used SMOTE for class balancing, which resampled the rows and broke the index alignment of our custom sample weights. As a result, the training script discarded the sample weights and trained on synthesized noise.
>
> To resolve this, I refactored the pipeline to remove SMOTE, fed the sample weights directly into XGBoost's training function, and regularized the trees by reducing tree depth from 6 to 3 and estimators from 400 to 150. This forced the model to ignore historical friendly matches, focus on recent competitive matches, and prevent overfitting. This increased our test validation accuracy by 5.95% absolute, bringing it up to 56.0%."

### Q2: "How did you design the data pipeline to handle messy or missing real-world data?"
> **Sample Answer:**
> "We integrated rosters with EA Sports FC 25 ratings and Transfermarkt statistics. Because player names vary between databases (e.g., accents, abbreviations, order), direct joins failed. I implemented a fuzzy matching step using the `rapidfuzz` library's `WRatio` scorer with a threshold of 78, which resolved name discrepancies. 
> 
> For missing attributes, I used a position-based imputation strategy. Rather than applying a global mean which would distort player profiles (like assigning a striker's low defense to a defender), I imputed missing values using the median of the player's specific positional group (GK, DEF, MID, FWD)."

### Q3: "Why did you choose XGBoost over Deep Learning for predicting match outcomes?"
> **Sample Answer:**
> "For tabular data of this scale (under 100k rows), Tree-based Ensemble models like XGBoost consistently outperform Deep Learning. Neural Networks struggle to learn split-based decisions on tabular features and are prone to overfitting. XGBoost is faster, highly regularizable, supports sample weights natively, and provides clear feature importances (e.g., showing us that Goal Difference and Goals Conceded were the most predictive features), making it highly explainable."

### Q4: "How does the player clustering feature work, and how did you select your features?"
> **Sample Answer:**
> "We wanted to identify player archetypes based on Transfermarkt stats. I applied K-Means clustering on five features: total goals, assists, minutes played, average goals, and assists per game. Because minutes played has a much larger scale than goals per game, I applied standard scaling beforehand.
> 
> To make the clusters interpretable, I ran K-Means with $K=4$ and wrote a dynamic heuristic mapping. By evaluating the centroid coordinates, we dynamically labeled the clusters based on their strongest features: the cluster with the highest goals per game became 'Clinical Striker', the highest assists became 'Playmaker', the highest minutes became 'Workhorse', and the remainder became 'Rotation Player'."
