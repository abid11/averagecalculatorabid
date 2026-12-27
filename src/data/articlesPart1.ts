import { BlogArticle } from './articlesTypes';

export const ARTICLES_PART_1: BlogArticle[] = [
  {
    slug: 'how-to-calculate-the-mean',
    title: 'How to Calculate the Mean: Formula, Examples & Step-by-Step Guide',
    metaTitle: 'How to Calculate the Mean — Formula & Examples',
    description:
      'Learn how to calculate the arithmetic mean with clear formulas, step-by-step worked examples, negative numbers, decimals, and common edge cases.',
    category: 'Foundations',
    datePublished: '2026-12-01',
    dateModified: '2026-12-27',
    readTime: '5 min read',
    intro:
      'The arithmetic mean is the single number most people have in mind when they say "average." Whether you are averaging weekly grocery receipts, quiz grades, or daily step counts, the mean compresses an entire list of numbers into one balanced center point. Because the formula is simple, it appears across school mathematics, business reporting, science, and personal budgeting. Understanding how the mean works—and where it can quietly mislead you—helps you read numbers with much greater confidence.',
    sections: [
      {
        heading: 'The Formula for the Arithmetic Mean',
        paragraphs: [
          'To calculate the mean, add every value in your dataset together and divide that total by how many values you added. Statisticians write the sample mean with an x-bar symbol and the population mean with the Greek letter mu, yet both use the exact same arithmetic procedure when you already have every observation in front of you.',
          'Think of the mean as the "fair share" value. If four friends pool different amounts of money and redistribute the total equally, every friend ends up holding the mean. That physical intuition explains why changing even one number in a list always shifts the mean, and why extreme numbers pull the mean in their direction.',
        ],
        formula: 'Mean = (x₁ + x₂ + … + xₙ) ÷ n = Σx ÷ n',
      },
      {
        heading: 'Worked Example With Four Whole Numbers',
        paragraphs: [
          'Suppose you want the mean of the dataset 10, 20, 30, and 40. First, count the values: there are 4 numbers, so n = 4. Next, add them carefully from left to right to avoid mental carry errors: 10 plus 20 is 30, plus 30 is 60, plus 40 is 100. Finally, divide 100 by 4 to get 25.',
          'Notice how evenly spaced numbers behave: 25 sits halfway between 10 and 40, and halfway between 20 and 30. When a dataset is symmetric, the mean and median match exactly. You can double-check this right away in our interactive tool above by clicking the sample button labeled 10, 20, 30, 40.',
        ],
        example: {
          title: 'Dataset: 10, 20, 30, 40',
          lines: [
            'Step 1 — Count the values: n = 4',
            'Step 2 — Sum the values: 10 + 20 + 30 + 40 = 100',
            'Step 3 — Divide sum by count: 100 ÷ 4 = 25',
            'Result — Mean = 25 (Median is also 25)',
          ],
        },
        internalLink: {
          label: 'Run 10, 20, 30, 40 in the Average Calculator',
          to: '/',
        },
      },
      {
        heading: 'Calculating the Mean With Decimals, Zeros, and Negatives',
        paragraphs: [
          'Real-world measurements rarely stay neat whole numbers. You might record winter morning temperatures such as −4.5, −1.0, 2.5, and 5.0 degrees Celsius. Add the signed numbers carefully: −4.5 plus −1.0 equals −5.5; adding 2.5 brings you to −3.0; adding 5.0 gives a sum of 2.0. Divide 2.0 by 4 to obtain a mean temperature of 0.5 degrees Celsius.',
          'Zeros require extra attention because a zero is still a real observation. If a small shop makes 0, 120, 180, and 100 dollars across four rainy afternoons, you must divide the sum of 400 by 4, not by 3. Dropping zero inflates the daily mean from 100 dollars to 133.33 dollars, which misrepresents revenue.',
        ],
      },
      {
        heading: 'When You Should Pair the Mean With Other Measures',
        paragraphs: [
          'While the mean is ideal for balanced measurements like test scores without extremes or manufacturing tolerances, it reacts strongly to outliers. One unusually large invoice or one missed assignment scored as zero can pull the mean far away from what is typical. Reporting the median alongside the mean gives readers a quick sense of whether the dataset is balanced or skewed.',
          'If your numbers represent different levels of importance—such as exam categories worth 20%, 30%, and 50%—use a weighted mean instead of a simple mean. And when you are averaging percentage growth rates over multiple years, the geometric mean avoids overstating compounded returns.',
        ],
        internalLink: {
          label: 'Compare Mean, Median, and Mode Explained',
          to: '/blog/mean-median-and-mode-explained',
        },
      },
      {
        heading: 'Quick Sanity Checks Before Reporting Your Mean',
        paragraphs: [
          'Before putting any average into a report, email, or homework sheet, verify three facts. First, the mean must always lie strictly between your minimum and maximum values (unless every value is identical, in which case all three match). Second, confirm that the sum divided back by the count matches the original total without rounding drift. Third, check that you included repeated numbers every time they appeared, rather than deduplicating the list.',
        ],
        bullets: [
          'Always verify the count (n), especially when zeros or repeated entries appear.',
          'Check that min ≤ mean ≤ max as an immediate arithmetic guardrail.',
          'Watch rounding: keep extra decimal places during intermediate steps and round only the final answer.',
          'Include a measure of spread such as range or interquartile range so the average has context.',
        ],
      },
    ],
    relatedSlugs: [
      'mean-median-and-mode-explained',
      'when-to-use-median-instead-of-mean',
      'common-average-mistakes',
    ],
  },
  {
    slug: 'mean-median-and-mode-explained',
    title: 'Mean, Median, and Mode Explained With Clear Side-by-Side Examples',
    metaTitle: 'Mean, Median, and Mode Explained — Simple Examples',
    description:
      'Understand the difference between mean, median, and mode using plain language, worked examples, tie rules, and practical tips for choosing the right average.',
    category: 'Foundations',
    datePublished: '2026-12-03',
    dateModified: '2026-12-27',
    readTime: '6 min read',
    intro:
      'Mean, median, and mode are known together as measures of central tendency because each tries to summarize a list of numbers with a single representative value. Even though textbooks introduce them in the same week, they answer three very different questions about your data. Choosing the right one prevents misreading salaries, survey responses, sports stats, and classroom grades.',
    sections: [
      {
        heading: 'What Each Measure Actually Tells You',
        paragraphs: [
          'The mean calculates the mathematical balance point by summing all values and dividing by the count. The median finds the physical middle value after sorting the numbers from smallest to largest. The mode simply spots the most frequently occurring value in the set.',
          'Because each uses a different rule, a single dataset can produce three noticeably different answers. None of them is "wrong"—each illuminates a distinct feature of how the numbers are distributed.',
        ],
      },
      {
        heading: 'Worked Example: 2, 4, 4, 6',
        paragraphs: [
          'Let us examine the compact dataset 2, 4, 4, 6. To find the mean, sum the four entries (2 + 4 + 4 + 6 = 16) and divide by 4 to get 4. To find the median, verify the values are sorted ascending and average the two central entries (4 and 4), which again produces 4. To find the mode, count how often each distinct number appears: 2 appears once, 4 appears twice, and 6 appears once. Therefore, the mode is 4 with frequency 2.',
          'Here all three measures agree at 4 because the numbers form a tight, symmetric cluster around 4. Now contrast that with a skewed dataset to see why statisticians rarely stop at just one measure.',
        ],
        example: {
          title: 'Dataset: 2, 4, 4, 6',
          lines: [
            'Mean = (2 + 4 + 4 + 6) ÷ 4 = 16 ÷ 4 = 4',
            'Median = middle of [2, 4, 4, 6] = (4 + 4) ÷ 2 = 4',
            'Mode = most frequent value = 4 (appears 2 times)',
            'Range = 6 − 2 = 4',
          ],
        },
        internalLink: {
          label: 'Test 2, 4, 4, 6 in the Average Calculator',
          to: '/',
        },
      },
      {
        heading: 'Handling Even Counts, No Mode, and Multiple Modes',
        paragraphs: [
          'Two edge cases trip up students constantly. First, when a dataset has an even count of observations, there is no single middle entry. You must average the two central numbers after sorting. In [10, 20, 30, 40], the two central numbers are 20 and 30, so the median is 25—even though 25 never appeared in the original list.',
          'Second, a dataset can have zero modes, one mode (unimodal), two modes (bimodal), or several modes (multimodal). When every unique value appears the exact same number of times—such as [10, 20, 30, 40] where each appears once—there is no mode. When two values tie for the highest count, such as [2, 4, 4, 6, 6, 8], both 4 and 6 are modes.',
        ],
      },
      {
        heading: 'A Skewed Example That Separates All Three',
        paragraphs: [
          'Imagine five small-business invoices: $100, $100, $120, $140, and $1,040. The mode is $100 because it appears twice. The median is $120 because it sits squarely in the third position. Yet the mean jumps to $300 ($1,500 ÷ 5) because of the single $1,040 invoice. Almost no client actually paid close to $300! Whenever the mean pulls far away from the median, inspect your data for skew or outliers before summarizing it.',
        ],
        bullets: [
          'Use the mean for symmetric, continuous data without extreme spikes.',
          'Use the median for skewed data like income, housing prices, or wait times.',
          'Use the mode for categorical choices, inventory sizes, or finding the most common score.',
        ],
        internalLink: {
          label: 'Learn When to Use Median Instead of Mean',
          to: '/blog/when-to-use-median-instead-of-mean',
        },
      },
    ],
    relatedSlugs: [
      'how-to-calculate-the-mean',
      'when-to-use-median-instead-of-mean',
      'how-outliers-affect-the-average',
    ],
  },
  {
    slug: 'when-to-use-median-instead-of-mean',
    title: 'When to Use the Median Instead of the Mean',
    metaTitle: 'When to Use Median Instead of Mean — Practical Rules',
    description:
      'Discover why statisticians prefer the median for skewed distributions, incomes, real estate prices, and wait times, with concrete numeric comparisons.',
    category: 'Analysis',
    datePublished: '2026-12-05',
    dateModified: '2026-12-27',
    readTime: '5 min read',
    intro:
      'One of the most valuable habits in data literacy is pausing before defaulting to the arithmetic mean. Although the mean is familiar and mathematically convenient, it treats every extreme outlier as having full pulling power. In many real-life datasets, the median provides a far more honest portrait of a "typical" observation.',
    sections: [
      {
        heading: 'How Skewness Pulls the Mean Away from Center',
        paragraphs: [
          'Consider a neighborhood of seven houses recently sold for $210,000, $225,000, $235,000, $240,000, $255,000, $260,000, and $1,375,000. Adding those seven prices produces $2,800,000, so the mean home price is $400,000. Yet six of the seven buyers paid $260,000 or less! Only one mansion skewed the arithmetic mean upward by roughly $160,000.',
          'By contrast, the median price is the fourth value in the sorted list: $240,000. It reflects what a typical household actually spent and ignores whether the luxury house sold for $1.375 million or $13.75 million.',
        ],
        example: {
          title: 'Neighborhood Sale Prices Comparison',
          lines: [
            'Prices: 210k, 225k, 235k, 240k, 255k, 260k, 1,375k',
            'Mean = 2,800k ÷ 7 = $400,000 (inflated by one mansion)',
            'Median = 4th value = $240,000 (reflects typical home)',
            'Difference = $160,000 gap between mean and median',
          ],
        },
        internalLink: {
          label: 'Try the Skewed Salaries sample in our calculator',
          to: '/',
        },
      },
      {
        heading: 'Common Real-World Datasets Where Median Wins',
        paragraphs: [
          'Economic agencies report median household income rather than mean income because a handful of billionaires can lift a national mean dramatically without improving the budget of a typical family. Similarly, emergency room wait times, website page-load durations, and customer support resolution times almost always have long right tails where a few stalled cases stretch far past normal response times.',
          'In performance engineering, teams frequently track the median (also called p50) alongside upper percentiles like p95 and p99. Pairing the median with spread metrics communicates both the everyday experience and the worst-case tail without letting one freak outage distort the typical reading.',
        ],
        bullets: [
          'Salaries and household incomes (right-skewed distributions).',
          'Real estate prices and monthly rent reports.',
          'Response times, delivery durations, and commute lengths.',
          'Any dataset containing flagged Tukey outliers or measurement errors.',
        ],
      },
      {
        heading: 'Ordinal Data and Open-Ended Brackets',
        paragraphs: [
          'The median also works smoothly when exact values are unavailable at the extremes. Imagine a survey asking respondents to pick a bracket such as "Under $25k", "$25k–$50k", "$50k–$100k", or "$100k+". You cannot compute an exact mean without guessing what "$100k+" represents, yet you can still identify the median bracket cleanly because order alone determines the middle.',
          'The same logic applies to 1-to-5 satisfaction ratings or ranked finish positions, where the gap between adjacent labels is not strictly equal.',
        ],
      },
      {
        heading: 'When the Mean Remains the Better Choice',
        paragraphs: [
          'Never abandon the mean altogether. When you need to compute totals—such as estimating total fuel cost for a fleet of vans, forecasting total revenue from expected customer spend, or summing calorie intake across a month—the mean is indispensable because mean × count always recovers the exact sum. In well-behaved symmetric data without outliers, the mean also uses more information from every observation and offers lower sampling variability.',
          'The clearest reporting practice is transparency: state both the mean and the median whenever they diverge noticeably, and briefly explain what caused the gap.',
        ],
        internalLink: {
          label: 'Read How Outliers Affect the Average',
          to: '/blog/how-outliers-affect-the-average',
        },
      },
    ],
    relatedSlugs: [
      'how-outliers-affect-the-average',
      'range-and-quartiles-explained',
      'mean-median-and-mode-explained',
    ],
  },
  {
    slug: 'how-to-calculate-weighted-average',
    title: 'How to Calculate a Weighted Average (Grades, Prices & Portfolios)',
    metaTitle: 'How to Calculate Weighted Average — Formula & Examples',
    description:
      'Step-by-step guide to calculating weighted averages for college grades, inventory cost, investment portfolios, and combined survey results.',
    category: 'Applied Math',
    datePublished: '2026-12-08',
    dateModified: '2026-12-27',
    readTime: '6 min read',
    intro:
      'A standard arithmetic mean treats every number in your list as equally important. In real life, equality is often the exception rather than the rule. A final exam usually counts far more than a weekly homework quiz. Buying 100 shares at one price matters more than buying 2 shares at another. A weighted average solves this by multiplying each value by a weight that reflects its relative importance.',
    sections: [
      {
        heading: 'The Weighted Average Formula',
        paragraphs: [
          'To compute a weighted average, multiply every value (x) by its matching weight (w), add all of those products together, and divide by the sum of all weights. Weights do not have to add up to 100 or 1—they can be percentages, credit hours, quantities purchased, or population sizes. The denominator automatically normalizes the total.',
          'Notice that when every weight equals 1, the formula simplifies directly back to the standard mean: sum of values divided by count.',
        ],
        formula: 'Weighted Average = Σ(xᵢ × wᵢ) ÷ Σwᵢ',
      },
      {
        heading: 'Worked Example: Course Grade With Syllabus Weights',
        paragraphs: [
          'Suppose your syllabus weights Homework at 20%, Midterm Exam at 30%, Lab Project at 15%, and Final Exam at 35%. Your scores are 92, 84, 90, and 88 respectively. A simple unweighted average gives (92 + 84 + 90 + 88) ÷ 4 = 88.5. Now compute the true weighted average by multiplying each score by its weight percentage.',
          'Because your lowest score (84) carries a heavier 30% weight than the Lab Project (15%), the weighted grade is 87.9—slightly below the unweighted average of 88.5. You can test this exact scenario in the Weighted Average tab of our calculator.',
        ],
        example: {
          title: 'Syllabus Grade Calculation',
          lines: [
            'Homework: 92 × 20 = 1,840',
            'Midterm Exam: 84 × 30 = 2,520',
            'Lab Project: 90 × 15 = 1,350',
            'Final Exam: 88 × 35 = 3,080',
            'Sum of products = 8,790 ÷ Total weight (100) = 87.9',
          ],
        },
        internalLink: {
          label: 'Open the Weighted Average Calculator tab',
          to: '/',
        },
      },
      {
        heading: 'Averaging Averages Requires Weights',
        paragraphs: [
          'One of the most frequent analytical mistakes is taking a plain average of two group averages when the groups have different sizes. Imagine Class A has 10 students averaging 90%, while Class B has 30 students averaging 70%. The combined average across all 40 students is NOT 80%.',
          'Weight each mean by its class size: (90 × 10 + 70 × 30) ÷ (10 + 30) = (900 + 2,100) ÷ 40 = 75%. Because Class B holds three times as many students, it pulls the combined average strongly toward 70%.',
        ],
      },
      {
        heading: 'Worked Example: Average Cost of Inventory Purchases',
        paragraphs: [
          'Small business owners and investors use the exact same weighted formula to calculate average cost per unit or per share. Suppose you buy 40 notebooks at $2.00 each and later restock 160 notebooks at $2.50 each. A plain average of $2.00 and $2.50 falsely says your unit cost is $2.25. Because four times as many notebooks were bought at the higher price, the true weighted cost is (40 × $2.00 + 160 × $2.50) ÷ (40 + 160) = ($80 + $400) ÷ 200 = $2.40 per notebook.',
          'Tracking weighted unit cost accurately protects profit margins whenever supplier prices shift between orders. The exact same calculation applies to dollar-cost averaging in stock portfolios, fuel surcharges across shipping lots, or blending coffee roasts at different wholesale rates.',
        ],
      },
      {
        heading: 'Checking Your Weights for Accuracy',
        paragraphs: [
          'Always verify that weights are non-negative and share the same unit. Do not mix decimals like 0.20 with whole percentages like 30 in the same calculation! Express every weight either as decimals (0.20, 0.30, 0.15, 0.35) or as consistent numbers (20, 30, 15, 35). Also confirm the weighted average falls between your lowest and highest input values—if not, one product or denominator entry was likely mistyped.',
        ],
        bullets: [
          'Confirm every weight uses the same scale (all percentages, all decimals, or all counts).',
          'Check that the total weight is strictly greater than zero before dividing.',
          'Sanity-check that your weighted average sits between the minimum and maximum input values.',
        ],
        internalLink: {
          label: 'Learn How to Calculate Your Average Grade',
          to: '/blog/how-to-calculate-your-average-grade',
        },
      },
    ],
    relatedSlugs: [
      'how-to-calculate-your-average-grade',
      'common-average-mistakes',
      'how-to-calculate-the-mean',
    ],
  },
  {
    slug: 'range-and-quartiles-explained',
    title: 'Range and Quartiles Explained: Measuring Spread With IQR',
    metaTitle: 'Range and Quartiles Explained — Q1, Q2, Q3 & IQR Guide',
    description:
      'Learn how to calculate range, Q1, Q2 (median), Q3, interquartile range (IQR), and Tukey outlier fences to measure spread accurately.',
    category: 'Analysis',
    datePublished: '2026-12-10',
    dateModified: '2026-12-27',
    readTime: '6 min read',
    intro:
      'An average tells you where the center of a dataset lies, yet two datasets with the exact same average can behave completely differently. One class might score tightly between 78 and 82, while another swings wildly from 40 to 100. Both have a mean of 80. Range and quartiles fill in that missing story by measuring how tightly or widely your numbers spread out.',
    sections: [
      {
        heading: 'Range: The Quickest Measure of Total Spread',
        paragraphs: [
          'The range is simply the difference between the largest value and the smallest value: Range = Max − Min. For the dataset 10, 20, 30, 40, the range is 40 − 10 = 30. It takes two seconds to calculate and immediately tells you the full span covered by your observations.',
          'Its main weakness is extreme sensitivity. Because range looks at only the two outermost points, one stray data-entry typo can double or triple the range even when every other number sits closely clustered.',
        ],
        formula: 'Range = Max − Min   |   IQR = Q3 − Q1',
      },
      {
        heading: 'Quartiles: Splitting Sorted Data Into Four Quarters',
        paragraphs: [
          'Quartiles divide an ordered dataset into four roughly equal segments. Q1 (the first quartile or 25th percentile) marks the value below which roughly one quarter of observations fall. Q2 is the median (50th percentile). Q3 (the third quartile or 75th percentile) sits above roughly three quarters of the data.',
          'Our calculator uses the exclusive median-of-halves method widely taught in introductory statistics (also called the Moore & McCabe method). First sort the dataset ascending and find Q2 (the median). If the count n is odd, exclude that central median value before taking the median of the lower half (Q1) and upper half (Q3). If n is even, split cleanly down the middle.',
        ],
        example: {
          title: 'Dataset: 10, 20, 30, 40',
          lines: [
            'Sorted data: [10, 20, 30, 40]',
            'Lower half: [10, 20] → Q1 = (10 + 20) ÷ 2 = 15',
            'Overall median: Q2 = (20 + 30) ÷ 2 = 25',
            'Upper half: [30, 40] → Q3 = (30 + 40) ÷ 2 = 35',
            'IQR = Q3 − Q1 = 35 − 15 = 20',
          ],
        },
        internalLink: {
          label: 'Inspect Quartiles and Dot Plot in the Calculator',
          to: '/',
        },
      },
      {
        heading: 'Interquartile Range (IQR) and Outlier Fences',
        paragraphs: [
          'The interquartile range equals Q3 minus Q1 and captures the spread of the middle 50% of your data. Because it ignores the bottom 25% and top 25%, the IQR stays rock solid even when extreme outliers sneak into a dataset.',
          'Statistician John Tukey formalized a popular rule of thumb for spotting outliers using the IQR. Compute a lower fence at Q1 − 1.5 × IQR and an upper fence at Q3 + 1.5 × IQR. Any value falling outside those fences is flagged as a potential outlier worthy of a second look—whether it turns out to be a typo or an important real-world anomaly.',
        ],
        bullets: [
          'Lower Fence = Q1 − 1.5 × IQR',
          'Upper Fence = Q3 + 1.5 × IQR',
          'Values strictly below the lower fence or above the upper fence are flagged as outliers.',
          'The five-number summary consists of Min, Q1, Median (Q2), Q3, and Max.',
        ],
      },
      {
        heading: 'Why Different Software Sometimes Shows Slightly Different Quartiles',
        paragraphs: [
          'If you compare calculator results with spreadsheets like Excel or Google Sheets, you may occasionally see small differences in Q1 and Q3 on small datasets. That is because there are multiple valid interpolation formulas (such as exclusive vs inclusive percentiles). The exclusive method used here and linear interpolation both converge quickly as your sample size grows larger.',
        ],
        internalLink: {
          label: 'See How Outliers Affect the Average',
          to: '/blog/how-outliers-affect-the-average',
        },
      },
    ],
    relatedSlugs: [
      'how-outliers-affect-the-average',
      'when-to-use-median-instead-of-mean',
      'mean-median-and-mode-explained',
    ],
  },
];
