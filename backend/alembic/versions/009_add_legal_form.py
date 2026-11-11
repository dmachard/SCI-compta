"""add legal_form to sci

Revision ID: 009_add_legal_form
Revises: 008_normalize_status
Create Date: 2026-11-11
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = '009_add_legal_form'
down_revision: Union[str, None] = '008_normalize_status'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column('sci', sa.Column('legal_form', sa.String(50), server_default='SCI', nullable=False))


def downgrade() -> None:
    op.drop_column('sci', 'legal_form')

