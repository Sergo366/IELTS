import { targetBands, loadTopicVocabulary } from '../../entities/speaking';
import { BandPractice } from '../../shared/ui/band-practice';

export function TargetBandVocabulary({ vocabularyKey }: { vocabularyKey: string }) {
  return (
    <BandPractice
      targetBands={targetBands}
      title="Vocabulary"
      intro="Choose a target band and try the expressions in your answers."
      load={loadTopicVocabulary}
      topicKey={vocabularyKey}
    >
      {(band, data) => data.bands[band].map(index => {
        const { expression, meaning, translation, example } = data.entries[index];
        return (
          <li key={`${vocabularyKey}-${expression}`}>
            <details>
              <summary>{expression}</summary>
              <dl className="band-practice__definition">
                <dt>Meaning</dt>
                <dd>{meaning}</dd>
                <dt lang="uk">Українською</dt>
                <dd lang="uk">{translation}</dd>
                <dt>Example</dt>
                <dd>{example}</dd>
              </dl>
            </details>
          </li>
        );
      })}
    </BandPractice>
  );
}
