"use client";

import { useMemo, useState } from 'react';
import { analyzeNiches, type UserInputs, type AnalysisResult } from '@/lib/analysis';

const monetizationGoals = [
  { label: '$500/month', value: '500' },
  { label: '$2000/month', value: '2000' },
  { label: '$5000/month', value: '5000' },
  { label: 'maximum growth', value: 'max' }
] as const;

export default function Page() {
  const [interests, setInterests] = useState('fitness, business, mental health, finance');
  const [hours, setHours] = useState(8);
  const [goal, setGoal] = useState<typeof monetizationGoals[number]['value']>('2000');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const userInputs: UserInputs = useMemo(
    () => ({
      interests,
      hoursPerWeek: hours,
      monetizationGoal: goal
    }),
    [interests, hours, goal]
  );

  function onAnalyze() {
    setLoading(true);
    // simulate async for UX
    setTimeout(() => {
      const analysis = analyzeNiches(userInputs);
      setResult(analysis);
      setLoading(false);
    }, 200);
  }

  return (
    <main style={{ padding: '32px', maxWidth: 1100, margin: '0 auto' }}>
      <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>Motivation Niche Analyzer</h1>
      <p style={{ color: '#444', marginBottom: 24 }}>
        Enter your interests, available time, and goal. Get data-backed niches and micro-niches optimized for low competition and monetization.
      </p>

      <section style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr' }}>
        <label style={{ display: 'grid', gap: 8 }}>
          <span>Interests/skills (comma-separated)</span>
          <input
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            placeholder="e.g., fitness, business, mental health, finance"
            style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd' }}
          />
        </label>

        <label style={{ display: 'grid', gap: 8 }}>
          <span>Available time (hours/week)</span>
          <input
            type="number"
            min={1}
            max={80}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd', maxWidth: 200 }}
          />
        </label>

        <label style={{ display: 'grid', gap: 8 }}>
          <span>Monetization goal</span>
          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value as any)}
            style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid #ddd', maxWidth: 260 }}
          >
            {monetizationGoals.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>
        </label>

        <div>
          <button
            onClick={onAnalyze}
            disabled={loading}
            style={{
              background: '#111827',
              color: 'white',
              padding: '12px 16px',
              borderRadius: 8,
              border: 'none',
              cursor: 'pointer',
              minWidth: 160
            }}
          >
            {loading ? 'Analyzing?' : 'Analyze niches'}
          </button>
        </div>
      </section>

      {result && (
        <section style={{ marginTop: 32 }}>
          <Summary result={result} />
          <Details result={result} />
        </section>
      )}

      <footer style={{ marginTop: 48, color: '#666' }}>
        <small>
          Estimates are heuristic and directional. Use as input for testing content, not as guarantees.
        </small>
      </footer>
    </main>
  );
}

function Badge({ label, value, tone }: { label: string; value: string; tone?: 'ok' | 'warn' | 'good' }) {
  const bg = tone === 'good' ? '#DCFCE7' : tone === 'warn' ? '#FEF9C3' : '#E5E7EB';
  const color = tone === 'good' ? '#166534' : tone === 'warn' ? '#854D0E' : '#111827';
  return (
    <span style={{ background: bg, color, padding: '6px 10px', borderRadius: 999, fontSize: 13, fontWeight: 600 }}>
      {label}: {value}
    </span>
  );
}

function Summary({ result }: { result: AnalysisResult }) {
  const top = result.recommendations[0];
  return (
    <div style={{ border: '1px solid #eee', borderRadius: 12, padding: 20 }}>
      <h2 style={{ fontSize: 22, marginBottom: 8 }}>Recommended best niche</h2>
      <div style={{ fontSize: 18, fontWeight: 700 }}>{top.mainNiche}</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
        <Badge label="Competition" value={top.competitionLevel} tone={top.competitionLevel === 'Low' ? 'good' : top.competitionLevel === 'Medium' ? 'ok' : 'warn'} />
        <Badge label="CPM" value={`$${top.cpmRange.min.toFixed(2)}-$${top.cpmRange.max.toFixed(2)}`} />
        <Badge label="Trend" value={top.searchTrend} tone={top.searchTrend === 'growing' ? 'good' : top.searchTrend === 'declining' ? 'warn' : 'ok'} />
        <Badge label="Loyalty" value={`${top.audienceLoyalty}/10`} />
        <Badge label="Saturation" value={`${top.contentSaturation}/10`} tone={top.contentSaturation <= 4 ? 'good' : top.contentSaturation <= 7 ? 'ok' : 'warn'} />
        <Badge label="Monetization" value={`${top.monetizationTimelineMonths} mo`} />
      </div>
      <div style={{ marginTop: 12, color: '#374151' }}>{top.rationale}</div>
    </div>
  );
}

function Details({ result }: { result: AnalysisResult }) {
  return (
    <div style={{ marginTop: 20, display: 'grid', gap: 16 }}>
      {result.recommendations.map((rec) => (
        <div key={rec.mainNiche} style={{ border: '1px solid #eee', borderRadius: 12, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <h3 style={{ fontSize: 18, margin: 0 }}>{rec.mainNiche}</h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Badge label="Competition" value={rec.competitionLevel} tone={rec.competitionLevel === 'Low' ? 'good' : rec.competitionLevel === 'Medium' ? 'ok' : 'warn'} />
              <Badge label="CPM" value={`$${rec.cpmRange.min.toFixed(2)}-$${rec.cpmRange.max.toFixed(2)}`} />
              <Badge label="Trend" value={rec.searchTrend} tone={rec.searchTrend === 'growing' ? 'good' : rec.searchTrend === 'declining' ? 'warn' : 'ok'} />
              <Badge label="Loyalty" value={`${rec.audienceLoyalty}/10`} />
              <Badge label="Saturation" value={`${rec.contentSaturation}/10`} tone={rec.contentSaturation <= 4 ? 'good' : rec.contentSaturation <= 7 ? 'ok' : 'warn'} />
              <Badge label="Monetization" value={`${rec.monetizationTimelineMonths} mo`} />
            </div>
          </div>
          <p style={{ marginTop: 8, color: '#374151' }}>{rec.rationale}</p>
          <div style={{ marginTop: 8 }}>
            <strong>Micro-niches</strong>
            <ol style={{ marginTop: 8, display: 'grid', gap: 6 }}>
              {rec.microNiches.map((m) => (
                <li key={m.title}>
                  <div style={{ fontWeight: 600 }}>{m.title}</div>
                  <div style={{ color: '#374151' }}>{m.pitch}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ))}
    </div>
  );
}
