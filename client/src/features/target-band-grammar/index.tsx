import { Fragment } from 'react';
import { targetBands, loadTopicGrammar } from '../../entities/speaking';
import { BandPractice } from '../../shared/ui/band-practice';

export function TargetBandGrammar({ topicKey }: { topicKey: string }) {
  return (
    <BandPractice
      targetBands={targetBands}
      title="Grammar"
      intro="Choose a target band and try the structures in your answers."
      load={loadTopicGrammar}
      topicKey={topicKey}
    >
      {(band, { bands, patterns, examples }) => bands[band].map(id => (
        <li key={`${topicKey}-${id}`}>
          <details>
            <summary>{patterns[id].title}</summary>
            <dl className="band-practice__definition">
              <dt>Structure</dt>
              <dd>{patterns[id].structure}</dd>
              {examples[id].map(({ example, translation }, index) => (
                <Fragment key={example}>
                  <dt>Example {index + 1}</dt>
                  <dd>{example}</dd>
                  <dt lang="uk">Українською</dt>
                  <dd lang="uk">{translation}</dd>
                </Fragment>
              ))}
            </dl>
          </details>
        </li>
      ))}
    </BandPractice>
  );
}
