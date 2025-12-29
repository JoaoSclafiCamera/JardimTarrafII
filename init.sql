-- Criar tabela inscritos
CREATE TABLE IF NOT EXISTS `inscritos` (
  `idinscritos` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(500) DEFAULT NULL,
  `cpf` varchar(11) DEFAULT NULL,
  `cnpj` varchar(14) DEFAULT NULL,
  `rg` varchar(45) DEFAULT NULL,
  `profissao` varchar(255) DEFAULT NULL,
  `rua` varchar(355) DEFAULT NULL,
  `numero` varchar(45) DEFAULT NULL,
  `telefone` varchar(45) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `data_cadastro` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `pagante_cpf` varchar(11) DEFAULT NULL,
  `pagante_nome` varchar(500) DEFAULT NULL,
  PRIMARY KEY (`idinscritos`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Inserir dados de teste
INSERT INTO `inscritos` (`nome`, `cpf`, `rg`, `profissao`, `rua`, `numero`, `telefone`, `email`, `data_cadastro`) VALUES
('Maria Silva Santos', '12345678901', '123456789', 'Professora', 'Rua das Flores', '123', '17991234567', 'maria.silva@email.com', '2024-01-15'),
('Joao Carlos Oliveira', '23456789012', '234567890', 'Engenheiro', 'Avenida Brasil', '456', '17992345678', 'joao.oliveira@email.com', '2024-02-20'),
('Ana Paula Ferreira', '34567890123', '345678901', 'Medica', 'Rua Sao Paulo', '789', '17993456789', 'ana.ferreira@email.com', '2024-03-10'),
('Carlos Eduardo Lima', '45678901234', '456789012', 'Advogado', 'Rua Rio de Janeiro', '321', '17994567890', 'carlos.lima@email.com', '2024-04-05'),
('Fernanda Costa Souza', '56789012345', '567890123', 'Arquiteta', 'Avenida Central', '654', '17995678901', 'fernanda.souza@email.com', '2024-05-12'),
('Ricardo Almeida Neto', '67890123456', '678901234', 'Contador', 'Rua das Palmeiras', '987', '17996789012', 'ricardo.neto@email.com', '2024-06-18'),
('Patricia Mendes Rocha', '78901234567', '789012345', 'Dentista', 'Rua dos Ipes', '147', '17997890123', 'patricia.rocha@email.com', '2024-07-22'),
('Lucas Rodrigues Martins', '89012345678', '890123456', 'Programador', 'Avenida Tecnologia', '258', '17998901234', 'lucas.martins@email.com', '2024-08-30'),
('Juliana Pereira Castro', '90123456789', '901234567', 'Psicologa', 'Rua da Paz', '369', '17999012345', 'juliana.castro@email.com', '2024-09-14'),
('Roberto Santos Filho', '01234567890', '012345678', 'Empresario', 'Rua do Comercio', '741', '17990123456', 'roberto.filho@email.com', '2024-10-08');
