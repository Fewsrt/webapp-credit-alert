'use client';

import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Button,
  Box,
  Typography,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { Transaction } from '@/types';

interface TransactionTableProps {
  transactions: Transaction[];
  onTransactionsChange: (transactions: Transaction[]) => void;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
  onTransactionsChange,
}) => {
  const addTransaction = () => {
    const newTransaction: Transaction = {
      transaction: '',
      amount: 0,
    };
    onTransactionsChange([...transactions, newTransaction]);
  };

  const removeTransaction = (index: number) => {
    const newTransactions = transactions.filter((_, i) => i !== index);
    onTransactionsChange(newTransactions);
  };

  const updateTransaction = (
    index: number,
    field: keyof Transaction,
    value: string | number
  ) => {
    const newTransactions = [...transactions];
    newTransactions[index] = {
      ...newTransactions[index],
      [field]: field === 'amount' ? Number(value) || 0 : value,
    };
    onTransactionsChange(newTransactions);
  };

  const totalAmount = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);

  return (
    <Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h6">รายการธุรกรรม</Typography>
        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={addTransaction}
          color="primary"
        >
          เพิ่มรายการ
        </Button>
      </Box>

      <TableContainer component={Paper} elevation={1}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell width="60%">รายการ</TableCell>
              <TableCell width="30%">จำนวนเงิน (บาท)</TableCell>
              <TableCell width="10%" align="center">
                จัดการ
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.map((transaction, index) => (
              <TableRow key={index}>
                <TableCell>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="ระบุรายการ"
                    value={transaction.transaction}
                    onChange={(e) =>
                      updateTransaction(index, 'transaction', e.target.value)
                    }
                    error={!transaction.transaction.trim()}
                    helperText={
                      !transaction.transaction.trim() ? 'กรุณาระบุรายการ' : ''
                    }
                  />
                </TableCell>
                <TableCell>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    placeholder="0.00"
                    value={transaction.amount}
                    onChange={(e) =>
                      updateTransaction(index, 'amount', e.target.value)
                    }
                    inputProps={{ min: 0, step: 0.01 }}
                    error={transaction.amount < 0}
                    helperText={
                      transaction.amount < 0 ? 'จำนวนเงินต้องไม่ติดลบ' : ''
                    }
                  />
                </TableCell>
                <TableCell align="center">
                  <IconButton
                    color="error"
                    onClick={() => removeTransaction(index)}
                    disabled={transactions.length === 1}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box mt={2} textAlign="right">
        <Typography variant="h6" color="primary">
          รวม:{' '}
          {totalAmount.toLocaleString('th-TH', { minimumFractionDigits: 2 })}{' '}
          บาท
        </Typography>
      </Box>
    </Box>
  );
};
