"""Testes da conferência com palavras e tempos sintéticos."""
import unittest

if __package__:
    from .conferir import compare, review_reasons
else:
    from conferir import compare, review_reasons


def item(word, start=0, confidence=1.0, duration=0.25):
    return dict(w=word, s=start, e=start + duration, confidence=confidence)


class TestConferencia(unittest.TestCase):
    def test_limiar_sem_arredondamento(self):
        abaixo = item('praia', confidence=.84999)
        limite = item('areia', 1, confidence=.85000)
        self.assertTrue(review_reasons(abaixo))
        self.assertEqual(review_reasons(limite), [])
        self.assertEqual(compare(['praia', 'areia'], [abaixo, limite]), ([], [abaixo]))

    def test_duracao_nula_com_alta_confianca(self):
        palavra = item('mas', 24.02, confidence=.988, duration=0)
        self.assertTrue(review_reasons(palavra))
        self.assertEqual(compare(['mas'], [palavra]), ([], [palavra]))

    def test_preposicoes_exigem_escuta_mesmo_quando_coincidem(self):
        for palavra in ('do', 'no', 'da', 'na', 'de', 'em', 'DO,'):
            with self.subTest(palavra=palavra):
                registro = item(palavra)
                motivos = review_reasons(registro)
                self.assertIsInstance(motivos, list)
                self.assertTrue(motivos)
                for motivo in motivos:
                    self.assertIsInstance(motivo, str)
                    self.assertTrue(motivo.strip())
                self.assertEqual(compare([palavra], [registro]), ([], [registro]))

    def test_troca_de_do_por_no(self):
        ouvido = [item('oceano'), item('no', 1), item('sul.', 2)]
        diferencas, escuta = compare('Oceano do Sul'.split(), ouvido)
        self.assertEqual(diferencas, [(1, 1.25, 'do', 'no')])
        self.assertEqual(escuta, [ouvido[1]])

    def test_contracoes_nao_sao_expandidas(self):
        ouvido = [item('para'), item('entrar', 1), item('para', 2),
                  item('o', 3), item('mapa', 4)]
        diferencas, _ = compare('pra entrar pro mapa'.split(), ouvido)
        self.assertEqual(diferencas, [(0, .25, 'pra', 'para'), (2, 3.25, 'pro', 'para o')])

    def test_palavra_omitida_sem_tempo_inventado(self):
        ouvido = [item('mesma'), item('hoje', 1)]
        diferencas, _ = compare('mesma praia hoje'.split(), ouvido)
        self.assertEqual(diferencas, [(1, 1, 'praia', '∅')])


if __name__ == '__main__':
    unittest.main()
