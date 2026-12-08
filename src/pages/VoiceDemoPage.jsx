import VoiceAssistant from "../components/VoiceAssistant.jsx";


export default function VoiceDemoPage() {
    return (

    <main className="page-section">
      <div className="page-intro">

          <span className="eyebrow">Voice-first worker experience</span>
          <h1>Try the Kaam Assistant</h1>

          <p className="lead">
              This demonstration uses browser speech recognition when supported and

              provides a manual fallback for every command.
          </p>

      </div>


      <div className="warning-message">

          Browser speech recognition accuracy varies. Hinglish may use an en-IN
          fallback, and Haryanvi must be tested with local speakers before being

          advertised as fully supported.
      </div>


      <VoiceAssistant />

    </main>
    );

}
