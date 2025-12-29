function CourseFlow() {
  return (
    <figure className="flowchart">
      <svg viewBox="0 0 820 340" role="img" aria-labelledby="flowchart-title flowchart-desc">
        <title id="flowchart-title">Fluxograma do curso</title>
        <desc id="flowchart-desc">
          {
            'Sequ\u00eancia recomendada para avan\u00e7ar pelos m\u00f3dulos, ap\u00eandices e trabalho final.'
          }
        </desc>
        <defs>
          <marker
            id="flow-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="8"
            markerHeight="8"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
          </marker>
        </defs>

        <ellipse cx="90" cy="40" rx="60" ry="20" className="flow-node" />
        <text x="90" y="44" textAnchor="middle">
          {'In\u00edcio'}
        </text>

        <polygon points="90,80 160,120 90,160 20,120" className="flow-node" />
        <text x="90" y="116" textAnchor="middle">
          {'Conhe\u00e7o'}
        </text>
        <text x="90" y="132" textAnchor="middle">
          HTML e CSS?
        </text>

        <rect x="200" y="95" width="140" height="50" rx="12" className="flow-node" />
        <text x="270" y="118" textAnchor="middle">
          {'M\u00f3dulo 01'}
        </text>
        <text x="270" y="134" textAnchor="middle">
          Primeiros passos
        </text>

        <polygon points="430,80 500,120 430,160 360,120" className="flow-node" />
        <text x="430" y="116" textAnchor="middle">
          {'Conhe\u00e7o'}
        </text>
        <text x="430" y="132" textAnchor="middle">
          JavaScript?
        </text>

        <rect x="560" y="95" width="180" height="50" rx="12" className="flow-node" />
        <text x="650" y="118" textAnchor="middle">
          {'Demais m\u00f3dulos'}
        </text>
        <text x="650" y="134" textAnchor="middle">
          e trilhas
        </text>

        <rect x="590" y="200" width="150" height="50" rx="12" className="flow-node" />
        <text x="665" y="229" textAnchor="middle">
          Trabalho final
        </text>

        <ellipse cx="665" cy="300" rx="60" ry="20" className="flow-node" />
        <text x="665" y="304" textAnchor="middle">
          Fim
        </text>

        <rect x="20" y="220" width="140" height="50" rx="12" className="flow-node" />
        <text x="90" y="249" textAnchor="middle">
          {'Ap\u00eandice I'}
        </text>

        <rect x="360" y="220" width="140" height="50" rx="12" className="flow-node" />
        <text x="430" y="249" textAnchor="middle">
          {'Ap\u00eandice II'}
        </text>

        <line x1="90" y1="60" x2="90" y2="80" className="flow-line" />

        <line x1="160" y1="120" x2="200" y2="120" className="flow-line" />
        <text x="180" y="110" textAnchor="middle" className="flow-label">
          Sim
        </text>

        <line x1="90" y1="160" x2="90" y2="220" className="flow-line" />
        <text x="110" y="195" textAnchor="start" className="flow-label">
          {'N\u00e3o'}
        </text>

        <path d="M 160 245 L 200 245 L 200 145" className="flow-line" />

        <line x1="340" y1="120" x2="360" y2="120" className="flow-line" />
        <line x1="500" y1="120" x2="560" y2="120" className="flow-line" />
        <text x="530" y="110" textAnchor="middle" className="flow-label">
          Sim
        </text>

        <line x1="430" y1="160" x2="430" y2="220" className="flow-line" />
        <text x="450" y="195" textAnchor="start" className="flow-label">
          {'N\u00e3o'}
        </text>

        <path d="M 500 245 L 560 245 L 560 145" className="flow-line" />

        <line x1="650" y1="145" x2="650" y2="200" className="flow-line" />
        <line x1="665" y1="250" x2="665" y2="280" className="flow-line" />
      </svg>
      <figcaption className="helper">
        {
          'Fluxograma do curso com decis\u00f5es e ap\u00eandices, reconstru\u00eddo em SVG para a apresenta\u00e7\u00e3o.'
        }
      </figcaption>
    </figure>
  );
}

export default CourseFlow;
