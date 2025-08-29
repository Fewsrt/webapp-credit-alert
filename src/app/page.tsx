'use client';

import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Autocomplete,
  Button,
  Box,
  Alert,
  Snackbar,
  CircularProgress,
} from '@mui/material';
import { Send as SendIcon } from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { th } from 'date-fns/locale';

import { TransactionTable } from '@/components/TransactionTable';
import { getActiveLineUsers } from '@/lib/firebaseClient';
import { sendFlexMessage } from '@/lib/api';
import { LineUser, Transaction, BillingFormData } from '@/types';

const billingFormSchema = z.object({
  userId: z.string().min(1, 'กรุณาเลือกผู้รับ'),
  statementMonth: z.string().min(1, 'กรุณาระบุเดือน'),
  transactionData: z
    .array(
      z.object({
        transaction: z.string().min(1, 'กรุณาระบุรายการ'),
        amount: z.number().min(0, 'จำนวนเงินต้องไม่ติดลบ'),
      })
    )
    .min(1, 'ต้องมีรายการอย่างน้อย 1 รายการ'),
});

type BillingFormSchema = z.infer<typeof billingFormSchema>;

export default function BillingPage() {
  const [lineUsers, setLineUsers] = useState<LineUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [usersLoading, setUsersLoading] = useState(true);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'info';
  }>({
    open: false,
    message: '',
    severity: 'info',
  });

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
    reset,
  } = useForm<BillingFormSchema>({
    resolver: zodResolver(billingFormSchema),
    defaultValues: {
      userId: '',
      statementMonth: format(new Date(), 'yyyy-MM'),
      transactionData: [{ transaction: '', amount: 0 }],
    },
    mode: 'onChange',
  });

  const watchedTransactions = watch('transactionData');

  useEffect(() => {
    const fetchLineUsers = async () => {
      try {
        setUsersLoading(true);
        const users = await getActiveLineUsers();
        setLineUsers(users);
      } catch (error) {
        console.error('Error fetching line users:', error);
        setSnackbar({
          open: true,
          message: 'ไม่สามารถโหลดรายชื่อผู้ใช้ได้',
          severity: 'error',
        });
      } finally {
        setUsersLoading(false);
      }
    };

    fetchLineUsers();
  }, []);

  const handleTransactionsChange = (transactions: Transaction[]) => {
    setValue('transactionData', transactions, { shouldValidate: true });
  };

  const onSubmit = async (data: BillingFormData) => {
    try {
      setLoading(true);
      const response = await sendFlexMessage(data);

      if (response.success) {
        setSnackbar({
          open: true,
          message: response.message || 'ส่งบิลสำเร็จ',
          severity: 'success',
        });
        reset();
      } else {
        setSnackbar({
          open: true,
          message: response.error || 'เกิดข้อผิดพลาด',
          severity: 'error',
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSnackbar({
        open: true,
        message: 'เกิดข้อผิดพลาดในการส่งบิล',
        severity: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const currentMonth = format(new Date(), 'MMMM yyyy', { locale: th });

  return (
    <Box 
      sx={{ 
        py: 4,
        display: 'flex',
        justifyContent: 'center',
        width: '100%'
      }}
    >
      <Box maxWidth="md" sx={{ width: '100%' }}>
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          textAlign="center"
          color="primary"
        >
          สร้างบิลยอดเรียกเก็บเงิน
        </Typography>

        <Card sx={{ mt: 3 }}>
          <CardContent sx={{ p: 4 }}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Box display="flex" flexDirection="column" gap={3}>
                {/* LINE User Selection */}
                <Controller
                  name="userId"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      options={lineUsers}
                      getOptionLabel={(option) =>
                        `${option.displayName} (${option.userId})`
                      }
                      isOptionEqualToValue={(option, value) =>
                        option.userId === value.userId
                      }
                      value={
                        lineUsers.find((user) => user.userId === field.value) ||
                        null
                      }
                      onChange={(_, newValue) =>
                        field.onChange(newValue?.userId || '')
                      }
                      loading={usersLoading}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="ส่งหา (LINE)"
                          placeholder="ค้นหาชื่อผู้ใช้..."
                          error={!!errors.userId}
                          helperText={errors.userId?.message}
                          InputProps={{
                            ...params.InputProps,
                            endAdornment: (
                              <>
                                {usersLoading ? (
                                  <CircularProgress color="inherit" size={20} />
                                ) : null}
                                {params.InputProps.endAdornment}
                              </>
                            ),
                          }}
                        />
                      )}
                    />
                  )}
                />

                {/* Statement Month */}
                <Controller
                  name="statementMonth"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="ประจำเดือน"
                      type="month"
                      fullWidth
                      error={!!errors.statementMonth}
                      helperText={
                        errors.statementMonth?.message ||
                        `เดือนปัจจุบัน: ${currentMonth}`
                      }
                      InputLabelProps={{ shrink: true }}
                    />
                  )}
                />

                {/* Transaction Table */}
                <Controller
                  name="transactionData"
                  control={control}
                  render={({ field }) => (
                    <TransactionTable
                      transactions={field.value}
                      onTransactionsChange={handleTransactionsChange}
                    />
                  )}
                />

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  startIcon={
                    loading ? <CircularProgress size={20} /> : <SendIcon />
                  }
                  disabled={
                    loading || !isValid || watchedTransactions.length === 0
                  }
                  sx={{ mt: 2, py: 1.5 }}
                >
                  {loading
                    ? 'กำลังส่ง...'
                    : `ส่งบิลไป LINE (${watchedTransactions.length} รายการ)`}
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbar.severity}
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
}
