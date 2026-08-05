import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Callout from '@site/src/components/Callout';
import Quiz from '@site/src/components/Quiz';
import Checklist from '@site/src/components/Checklist';
import { GoodBad, GoodExample, BadExample } from '@site/src/components/GoodBad';
import LevelBadge from '@site/src/components/LevelBadge';
import TimeEstimate from '@site/src/components/TimeEstimate';
import MilestoneCard from '@site/src/components/MilestoneCard';
import MilestoneGrid from '@site/src/components/MilestoneGrid';
import ProgressTracker from '@site/src/components/ProgressTracker';
import RoadmapStageProgress from '@site/src/components/RoadmapStageProgress';

export default {
  ...MDXComponents,
  Tabs,
  TabItem,
  Callout,
  Quiz,
  Checklist,
  GoodBad,
  GoodExample,
  BadExample,
  LevelBadge,
  TimeEstimate,
  MilestoneCard,
  MilestoneGrid,
  ProgressTracker,
  RoadmapStageProgress,
};
