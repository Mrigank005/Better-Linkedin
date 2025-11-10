import React from 'react';
import { motion } from 'framer-motion';
import type { Job } from '@/types';

interface JobCardProps {
  job: Job;
  onSave?: (jobId: string) => void;
  onApply?: (jobId: string) => void;
  isSaved?: boolean;
}

const JobCard: React.FC<JobCardProps> = ({ job, onSave, onApply, isSaved = false }) => {
  const formatSalary = (min: number, max: number, currency: string) => {
    return `${currency}${(min / 1000).toFixed(0)}k - ${currency}${(max / 1000).toFixed(0)}k`;
  };

  const formatPostedDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      className="card p-4 cursor-pointer"
    >
      <div className="flex items-start gap-3">
        {/* Company Logo */}
        <img
          src={job.company.logo}
          alt={job.company.name}
          className="w-12 h-12 rounded"
        />

        {/* Job Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base hover:underline line-clamp-1">
            {job.title}
          </h3>
          <p className="text-sm text-text-primary dark:text-text-primary-dark">
            {job.company.name}
          </p>
          <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
            {job.location}
          </p>
          
          {/* Salary */}
          {job.salary && (
            <p className="text-sm text-text-secondary dark:text-text-secondary-dark mt-1">
              {formatSalary(job.salary.min, job.salary.max, job.salary.currency)}
            </p>
          )}

          {/* Badges */}
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            {job.isEasyApply && (
              <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-button font-medium">
                Easy Apply
              </span>
            )}
            <span className="text-xs text-text-tertiary dark:text-text-tertiary-dark">
              {formatPostedDate(job.postedDate)}
            </span>
            {job.applicants && (
              <span className="text-xs text-text-tertiary dark:text-text-tertiary-dark">
                {job.applicants} applicants
              </span>
            )}
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSave?.(job.id);
          }}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
        >
          <span className="text-xl">{isSaved ? '🔖' : '📑'}</span>
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mt-4">
        {job.isEasyApply ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onApply?.(job.id);
            }}
            className="btn-primary flex-1"
          >
            Easy Apply
          </button>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onApply?.(job.id);
            }}
            className="btn-secondary flex-1"
          >
            Apply
          </button>
        )}
      </div>
    </motion.article>
  );
};

export default JobCard;
