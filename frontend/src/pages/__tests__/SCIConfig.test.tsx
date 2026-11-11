import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SCIConfig from '../SCIConfig';
import * as api from '../../api';

describe('SCIConfig Page', () => {
  const mockSci = {
    id: 1,
    name: 'SCI Test',
    legal_form: 'SCI',
    siren: '123456789',
    siret: '12345678900012',
    rcs: 'Paris',
    address: '10 Rue de Paris',
    creation_date: '2023-01-01',
    tax_regime: 'IR',
    fiscal_year_end_month: 12,
    fiscal_year_end_day: 31,
    share_capital: 1000,
    total_shares: 100,
    share_nominal_value: 10,
    currency: 'EUR',
  };

  const mockUser = {
    id: 1,
    email: 'gerant@example.com',
    full_name: 'Gerant Admin',
    role: 'gerant',
    is_active: true,
  };

  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(api.sciApi, 'get').mockResolvedValue(mockSci);
    vi.spyOn(api.authApi, 'me').mockResolvedValue(mockUser);
    vi.spyOn(api.sciApi, 'update').mockResolvedValue(mockSci);
  });

  it('renders Forme juridique field with value and allows updating', async () => {
    render(<SCIConfig />);

    expect(await screen.findByDisplayValue('SCI Test')).toBeInTheDocument();

    const legalFormInput = screen.getByDisplayValue('SCI');
    expect(legalFormInput).toBeInTheDocument();

    fireEvent.change(legalFormInput, { target: { value: 'SC' } });
    expect(legalFormInput).toHaveValue('SC');

    const submitBtn = screen.getByRole('button', { name: /enregistrer/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(api.sciApi.update).toHaveBeenCalledWith(
        expect.objectContaining({
          legal_form: 'SC',
        })
      );
    });
  });
});

