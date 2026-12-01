import React, { useState } from 'react';
import {
  Wallet,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  PiggyBank,
  TrendingUp,
  Trash2,
  Calendar,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { getTodayDateString } from '../lib/dateUtils';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { InputField } from '../components/ui/InputField';
import { SelectField } from '../components/ui/SelectField';

export const FinanceView: React.FC = () => {
  const { state, metrics, addFinanceTransaction, deleteFinanceTransaction } = useTracking();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [type, setType] = useState<'income' | 'expense' | 'savings' | 'investment'>('expense');
  const [amount, setAmount] = useState<number>(50);
  const [category, setCategory] = useState('Living');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(getTodayDateString());

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0) return;
    addFinanceTransaction({
      type,
      category,
      amount: Number(amount),
      currency: 'USD',
      description: description.trim() || category,
      transactionDate: date || getTodayDateString(),
    });
    setDescription('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-brand-primary" />
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Finance Tracker
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Monitor income, expenses, and cashflow with zero-start honest balances.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => setIsModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Transaction
        </Button>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card variant="surface" padding="md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
              Total Income
            </span>
            <span className="p-1.5 rounded-lg bg-green-100 text-green-700">
              <ArrowDownLeft className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-green-700">
            ${metrics.totalIncome.toFixed(2)}
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">Real recorded revenues</p>
        </Card>

        <Card variant="surface" padding="md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
              Total Expenses
            </span>
            <span className="p-1.5 rounded-lg bg-red-100 text-red-700">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-red-600">
            ${metrics.totalExpenses.toFixed(2)}
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">Real recorded outflows</p>
        </Card>

        <Card variant="surface" padding="md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
              Net Balance
            </span>
            <span className="p-1.5 rounded-lg bg-light-primary-container text-brand-primary">
              <PiggyBank className="w-4 h-4" />
            </span>
          </div>
          <div
            className={`mt-2 font-mono text-3xl font-bold ${
              metrics.netSavings >= 0 ? 'text-brand-primary' : 'text-error'
            }`}
          >
            ${metrics.netSavings.toFixed(2)}
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">Income minus expenses</p>
        </Card>
      </div>

      {/* Transactions History */}
      <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-normal text-brand-text">
            Transactions History ({state.financeTransactions.length})
          </h3>
          <Badge variant="neutral" size="sm">
            Cashflow Logs
          </Badge>
        </div>

        {state.financeTransactions.length === 0 ? (
          <div className="py-12 text-center text-xs text-brand-text-secondary">
            <Wallet className="w-8 h-8 text-brand-text-secondary/50 mx-auto mb-2" />
            <p>No financial transactions recorded yet.</p>
            <p className="mt-1 text-[11px] text-brand-text-secondary/70">
              Counters start at $0.00. Log your first expense or income entry to track cashflow.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="mt-3"
            >
              Log First Transaction
            </Button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {state.financeTransactions.slice().reverse().map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between p-3.5 rounded-xl bg-brand-surface border border-light-outline-variant text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-brand-text">{t.description}</span>
                    <Badge variant={t.type === 'income' ? 'success' : 'neutral'} size="sm">
                      {t.category}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-brand-text-secondary text-[11px]">
                    <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
                    <span>{t.transactionDate}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span
                    className={`font-mono text-sm font-bold ${
                      t.type === 'income' ? 'text-green-700' : 'text-brand-text'
                    }`}
                  >
                    {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                  </span>
                  <button
                    onClick={() => deleteFinanceTransaction(t.id)}
                    className="p-1 rounded text-brand-text-secondary hover:text-error"
                    title="Delete Transaction"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Transaction"
        subtitle="Record cash inflows or outflows to keep budgets accurate."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <SelectField
              label="Transaction Type *"
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              options={[
                { value: 'expense', label: 'Expense (Outflow)' },
                { value: 'income', label: 'Income (Inflow)' },
                { value: 'savings', label: 'Savings Reserve' },
                { value: 'investment', label: 'Investment' },
              ]}
            />
            <InputField
              label="Amount ($) *"
              type="number"
              step="0.01"
              min="0.01"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <SelectField
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={[
                { value: 'Living & Housing', label: 'Living & Housing' },
                { value: 'Food & Groceries', label: 'Food & Groceries' },
                { value: 'Tech & Subscriptions', label: 'Tech & Subscriptions' },
                { value: 'Transport', label: 'Transport' },
                { value: 'Education & Books', label: 'Education & Books' },
                { value: 'Health & Wellness', label: 'Health & Wellness' },
                { value: 'Salary / Client', label: 'Salary / Client' },
                { value: 'Other', label: 'Other' },
              ]}
            />
            <InputField
              label="Date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <InputField
            label="Description / Merchant"
            placeholder="e.g. AWS Cloud hosting, Grocery store, Client invoice"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Transaction
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
