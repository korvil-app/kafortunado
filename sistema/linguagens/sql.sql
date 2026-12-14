-- K-AFORTUNADO em SQL — memória e registros do foco: finanças e empreendedorismo
CREATE TABLE IF NOT EXISTS registros (
  id INTEGER PRIMARY KEY,
  ia TEXT DEFAULT 'K-AFORTUNADO',
  descricao TEXT,
  criado_em TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO registros (descricao) VALUES ('primeiro registro do K-AFORTUNADO');
SELECT * FROM registros WHERE ia = 'K-AFORTUNADO';
