
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  TrendingUp,
  AlertTriangle,
  CalendarDays,
  LockKeyhole,
  ClipboardCheck,
} from 'lucide-react';

import PageHeader from '../../components/common/PageHeader';
import DemoBanner from '../../components/common/DemoBanner';
import ChartCard from '../../components/common/ChartCard';
import ScoreChart from '../../components/dashboard/ScoreChart';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import ProgressBar from '../../components/common/ProgressBar';
import StatCard from '../../components/cards/StatCard';

import {
  mockScores,
  subjectProgress,
  weakTopics,
  resultsHistory,
} from '../../data/mock';
import { useAuth } from '../../context/AuthContext';
import { useMemo } from 'react';
import { useAttempts } from '../../context/AttemptContext';
import { hasSubscriptionAccess } from '../../utils/subscriptionAccess';

export default function Performance() {
  const { user } = useAuth();
  const { attempts } = useAttempts();

  const canAccessMonthly = hasSubscriptionAccess(user, 2);
  const canAccessQuarterly = hasSubscriptionAccess(user, 3);
  const quarterlyData = useMemo(() => {
  const now = new Date();

  const months = Array.from({ length: 3 }, (_, index) => {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - 2 + index,
      1
    );

    return {
      key: `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, '0')}`,
      month: date.toLocaleDateString('en-GB', {
        month: 'short',
        year: 'numeric',
      }),
      scores: [],
    };
  });

  const recentAttempts = attempts.filter((attempt) => {
    if (!attempt.completedAt) return false;

    const date = new Date(attempt.completedAt);
    const firstMonth = new Date(
      now.getFullYear(),
      now.getMonth() - 2,
      1
    );

    return date >= firstMonth && date <= now;
  });

  recentAttempts.forEach((attempt) => {
    const date = new Date(attempt.completedAt);
    const key = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, '0')}`;

    const month = months.find((item) => item.key === key);

    if (month) month.scores.push(attempt.score);
  });

  const monthlyScores = months.map((month) => ({
    month: month.month,
    score: month.scores.length
      ? Math.round(
          month.scores.reduce((sum, score) => sum + score, 0) /
            month.scores.length
        )
      : 0,
    exams: month.scores.length,
  }));

  const subjectGroups = {};
  const topicGroups = {};

  recentAttempts.forEach((attempt) => {
    (attempt.bySubject || []).forEach((subject) => {
      if (!subjectGroups[subject.subject]) {
        subjectGroups[subject.subject] = {
          subject: subject.subject,
          total: 0,
          correct: 0,
        };
      }

      subjectGroups[subject.subject].total += subject.total;
      subjectGroups[subject.subject].correct += subject.correct;
    });

    (attempt.byTopic || []).forEach((topic) => {
      const key = `${topic.subject}::${topic.topic}`;

      if (!topicGroups[key]) {
        topicGroups[key] = {
          subject: topic.subject,
          topic: topic.topic,
          total: 0,
          correct: 0,
        };
      }

      topicGroups[key].total += topic.total;
      topicGroups[key].correct += topic.correct;
    });
  });

  const subjects = Object.values(subjectGroups).map((subject) => ({
    ...subject,
    percentage: subject.total
      ? Math.round((subject.correct / subject.total) * 100)
      : 0,
  }));

  const topics = Object.values(topicGroups).map((topic) => ({
    ...topic,
    percentage: topic.total
      ? Math.round((topic.correct / topic.total) * 100)
      : 0,
  }));

  return {
    monthlyScores,
    recentAttempts,
    subjects,
    topics,
  };
}, [attempts]);

  const allResults = [
    ...attempts,
    ...resultsHistory,
  ];

  const latestResults = allResults.slice(0, 3);

  const averageScore = allResults.length
    ? Math.round(
        allResults.reduce((total, result) => total + result.score, 0) /
          allResults.length
      )
    : 0;

  return (
    <div className="container-page">
      <DemoBanner />

      <PageHeader
        title="Performance analytics"
        subtitle="Understand your strengths and where to focus next."
      />

      {/* Basic performance summary available to every plan */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon={ClipboardCheck}
          label="Exams taken"
          value={allResults.length}
        />

        <StatCard
          icon={TrendingUp}
          label="Average score"
          value={`${averageScore}%`}
        />

        <StatCard
          icon={TrendingUp}
          label="Latest score"
          value={
            latestResults.length
              ? `${latestResults[0].score}%`
              : 'N/A'
          }
        />
      </div>

      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <h4>Latest examination scores</h4>

          {latestResults.length ? (
            <ul className="mt-4 space-y-4">
              {latestResults.map((result, index) => (
                <li
                  key={`${result.title}-${result.date}-${index}`}
                  className="flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {result.title}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {result.date}
                    </p>
                  </div>

                  <span className={`font-bold ${
                    result.score >= 70
                      ? 'text-success'
                      : result.score >= 50
                      ? 'text-amber-600'
                      : 'text-danger'
                  }`}>
                    {result.score}%
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-ink-muted">
              You haven't completed an examination yet.
              Your scores will appear here.
            </p>
          )}
        </Card>

        <Card>
          <h4>Basic subject performance</h4>

          <ul className="mt-4 space-y-4">
            {subjectProgress.map((subject) => (
              <li key={subject.subject}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium">
                    {subject.subject}
                  </span>
                  <span className="font-semibold">
                    {subject.score}%
                  </span>
                </div>

                <ProgressBar value={subject.score} />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Monthly analytics */}
      {canAccessMonthly ? (
        <>
          <div className="grid gap-6 lg:grid-cols-2">
            <ChartCard title="Score trend" subtitle="Weekly average">
              <ScoreChart data={mockScores} />
            </ChartCard>

            <ChartCard title="Score by subject" subtitle="Average % per subject">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={subjectProgress}
                    margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" />
                    <XAxis dataKey="subject" fontSize={11} stroke="#64748B" />
                    <YAxis domain={[0, 100]} fontSize={12} stroke="#64748B" />
                    <Tooltip />
                    <Bar dataKey="score" fill="#2563EB" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card>
              <h4 className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                Topics to improve
              </h4>

              <ul className="mt-4 space-y-4">
                {weakTopics.map((topic) => (
                  <li key={topic.topic}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="font-medium">
                        {topic.topic}{' '}
                        <span className="text-ink-muted">
                          ({topic.subject})
                        </span>
                      </span>
                      <span className="font-semibold text-danger">
                        {topic.score}%
                      </span>
                    </div>

                    <ProgressBar value={topic.score} tone="danger" />
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <h4 className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-success" />
                Strongest subjects
              </h4>

              <ul className="mt-4 space-y-4">
                {[...subjectProgress]
                  .sort((a, b) => b.score - a.score)
                  .slice(0, 3)
                  .map((subject) => (
                    <li key={subject.subject}>
                      <div className="mb-1 flex justify-between text-sm">
                        <span className="font-medium">
                          {subject.subject}
                        </span>
                        <span className="font-semibold text-success">
                          {subject.score}%
                        </span>
                      </div>

                      <ProgressBar value={subject.score} tone="success" />
                    </li>
                  ))}
              </ul>
            </Card>
          </div>
        </>
      ) : (
        <Card>
          <div className="flex items-start gap-3">
            <LockKeyhole className="h-6 w-6 text-brand" />
            <div>
              <h4>Unlock detailed performance analytics</h4>
              <p className="mt-2 text-sm text-ink-muted">
                Upgrade to Monthly or Quarterly to access score
                trends, detailed subject analytics and weak-topic analysis.
              </p>
              <Button as={Link} to="/pricing" className="mt-4">
                View subscription plans
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Quarterly premium features */}
   {/* Quarterly premium features */}
{canAccessQuarterly ? (
  <>
    <div className="mt-6">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-brand" />
              Three-month performance overview
            </h4>
            <p className="mt-1 text-sm text-ink-muted">
              Your performance over the last three calendar months.
            </p>
          </div>

          <Button onClick={() => window.print()} variant="secondary">
            Download / Print report
          </Button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <StatCard
            icon={ClipboardCheck}
            label="Exams in this period"
            value={quarterlyData.recentAttempts.length}
          />

          <StatCard
            icon={TrendingUp}
            label="Quarterly average"
            value={
              quarterlyData.recentAttempts.length
                ? `${Math.round(
                    quarterlyData.recentAttempts.reduce(
                      (sum, attempt) => sum + attempt.score,
                      0
                    ) / quarterlyData.recentAttempts.length
                  )}%`
                : 'N/A'
            }
          />

          <StatCard
            icon={CalendarDays}
            label="Months tracked"
            value={
              quarterlyData.monthlyScores.filter(
                (month) => month.exams > 0
              ).length
            }
          />
        </div>
      </Card>
    </div>

    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      <ChartCard
        title="Month-to-month comparison"
        subtitle="Average examination score"
      >
        {quarterlyData.recentAttempts.length ? (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quarterlyData.monthlyScores}>
                <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" />
                <XAxis dataKey="month" fontSize={11} />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar
                  dataKey="score"
                  fill="#2563EB"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="py-10 text-center text-sm text-ink-muted">
            Complete an examination to start your monthly comparison.
          </p>
        )}
      </ChartCard>

      <Card>
        <h4>Monthly examination activity</h4>

        <div className="mt-4 space-y-4">
          {quarterlyData.monthlyScores.map((month) => (
            <div key={month.month}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="font-medium">{month.month}</span>
                <span className="text-ink-muted">
                  {month.exams} exam(s)
                </span>
              </div>
              <ProgressBar
                value={month.exams
                  ? Math.min(month.exams * 10, 100)
                  : 0}
              />
            </div>
          ))}
        </div>
      </Card>
    </div>

    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      <Card>
        <h4 className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-warning" />
          Advanced weak-topic analysis
        </h4>

        {quarterlyData.topics.length ? (
          <div className="mt-4 space-y-4">
            {[...quarterlyData.topics]
              .sort((a, b) => a.percentage - b.percentage)
              .slice(0, 5)
              .map((topic) => (
                <div key={`${topic.subject}-${topic.topic}`}>
                  <div className="mb-1 flex justify-between gap-3 text-sm">
                    <span className="font-medium">
                      {topic.topic}
                      <span className="text-ink-muted">
                        {' '}({topic.subject})
                      </span>
                    </span>
                    <span className="font-semibold text-danger">
                      {topic.percentage}%
                    </span>
                  </div>
                  <ProgressBar
                    value={topic.percentage}
                    tone="danger"
                  />
                </div>
              ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-ink-muted">
            Topic analysis will appear after you complete exams
            containing topic information.
          </p>
        )}
      </Card>

      <Card>
        <h4 className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-success" />
          Personalised study recommendations
        </h4>

        {quarterlyData.subjects.length ? (
          <div className="mt-4 space-y-4">
            {[...quarterlyData.subjects]
              .sort((a, b) => a.percentage - b.percentage)
              .slice(0, 3)
              .map((subject) => (
                <div key={subject.subject}>
                  <p className="font-medium">{subject.subject}</p>
                  <p className="mt-1 text-sm text-ink-muted">
                    {subject.percentage < 50
                      ? 'Give this subject priority. Review the fundamentals and practise more questions.'
                      : subject.percentage < 70
                      ? 'You are making progress. Revise challenging topics and practise consistently.'
                      : 'Good performance. Keep practising to maintain your strength.'}
                  </p>
                </div>
              ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-ink-muted">
            Study recommendations will appear once your exam
            performance has been recorded.
          </p>
        )}
      </Card>
    </div>

    <Card className="mt-6">
      <h4>Priority support</h4>
      <p className="mt-2 text-sm text-ink-muted">
        Need help with your learning or account? Our support team
        is available to assist you.
      </p>
      <Button as={Link} to="/contact" className="mt-4">
        Contact support
      </Button>
    </Card>
  </>
) : (
  <Card className="mt-6">
    <div className="flex items-start gap-3">
      <LockKeyhole className="h-6 w-6 text-brand" />
      <div>
        <h4>Three-month performance tracking</h4>
        <p className="mt-2 text-sm text-ink-muted">
          Compare your scores across three months, monitor improvement,
          receive personalised study recommendations and access printable
          performance reports. Available exclusively with the Quarterly plan.
        </p>
        <Button as={Link} to="/pricing" className="mt-4">
          Upgrade to Quarterly
        </Button>
      </div>
    </div>
  </Card>
)}
      
    </div>
  );
}
