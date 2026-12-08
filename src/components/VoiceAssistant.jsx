import { useEffect, useRef, useState } from "react";
import { Mic, RotateCcw, Square, Volume2 } from "lucide-react";


const commands = {

    jobs: {
         command: "Mujhe kaam chahiye",

         response:
           "Aapke aas paas teen demo jobs available hain: electrician, plumber aur construction helper."
    },

    electrician: {
         command: "Mere aas paas electrician ka kaam dikhao",

         response:
           "Jhajjar City mein electrician ka demo job available hai. Wage eight hundred rupees per day hai."
    },
    profile: {

         command: "Meri profile batao",
         response:

           "Aapka demo profile Ramesh Kumar ke naam se hai. Skill electrician aur experience five years hai."

    },
    offers: {

         command: "Mere kitne offers hain",
         response:

           "Aapke paas do demo hiring offers pending hain. Koi action karne se pehle confirmation zaroori hai."

    },
    available: {

         command: "Main aaj available hoon",
         response:
           "Kripya confirm karein. Kya aap aaj kaam ke liye available status lagana chahte hain?"
    },

    earnings: {
         command: "Meri kamai batao",

         response:
           "Is month ki recorded demo earnings four thousand eight hundred rupees hain. Ye payment confirmation nahi hai."
    }








};


export default function VoiceAssistant() {
     const [selectedCommand, setSelectedCommand] = useState("jobs");

     const [transcript, setTranscript] = useState("");
     const [response, setResponse] = useState(
          "Select a command or press the microphone."
     );
     const [listening, setListening] = useState(false);
     const recognitionRef = useRef(null);


     useEffect(() => {
          const SpeechRecognition =
               window.SpeechRecognition || window.webkitSpeechRecognition;


          if (!SpeechRecognition) {
               return;
          }


          const recognition = new SpeechRecognition();
          recognition.lang = "hi-IN";
          recognition.interimResults = false;
          recognition.continuous = false;


          recognition.onstart = () => setListening(true);


          recognition.onend = () => setListening(false);


          recognition.onerror = () => {
               setListening(false);
               setResponse(

                "Voice recognition failed. Please use the manual command selector."
               );
          };


          recognition.onresult = (event) => {
               const text = event.results[0][0].transcript;
               setTranscript(text);
               processSpeech(text);
          };


          recognitionRef.current = recognition;








       return () => {
            recognition.stop();
       };
    }, []);


    function processSpeech(text) {
       const normalised = text.toLowerCase();


       if (normalised.includes("electrician")) {
            setSelectedCommand("electrician");
            setResponse(commands.electrician.response);

            return;
       }


       if (normalised.includes("profile")) {

            setSelectedCommand("profile");
            setResponse(commands.profile.response);
            return;
       }


       if (normalised.includes("offer")) {
            setSelectedCommand("offers");
            setResponse(commands.offers.response);
            return;
       }


       if (normalised.includes("available")) {
            setSelectedCommand("available");

            setResponse(commands.available.response);
            return;

       }


       if (
            normalised.includes("kamai") ||
            normalised.includes("earning")
       ) {
            setSelectedCommand("earnings");
            setResponse(commands.earnings.response);
            return;

       }









        setSelectedCommand("jobs");
        setResponse(commands.jobs.response);
    }


    function runSelectedCommand() {
        const item = commands[selectedCommand];

        setTranscript(item.command);
        setResponse(item.response);

    }


    function startListening() {
        if (!recognitionRef.current) {

            setResponse(
               "Speech recognition is not supported by this browser. Use the manual selector instead."
            );

            return;
        }


        recognitionRef.current.start();
    }


    function stopListening() {

        recognitionRef.current?.stop();
        window.speechSynthesis?.cancel();

        setListening(false);
    }


    function speakResponse() {

        if (!window.speechSynthesis) {
            setResponse(

               "Speech output is not supported by this browser. You can read the response on screen."
            );

            return;
        }


        window.speechSynthesis.cancel();


        const utterance = new SpeechSynthesisUtterance(response);

        utterance.lang = "hi-IN";
        utterance.rate = 0.9;








        window.speechSynthesis.speak(utterance);

    }


    function resetAssistant() {
        stopListening();

        setTranscript("");
        setResponse("Select a command or press the microphone.");

    }


    return (
        <section className="voice-assistant">

           <div className="voice-toolbar">
               <label htmlFor="voice-command">Choose a demo command</label>


               <select
                   id="voice-command"
                   value={selectedCommand}
                   onChange={(event) => setSelectedCommand(event.target.value)}

               >
                   {Object.entries(commands).map(([key, item]) => (

                       <option key={key} value={key}>
                           {item.command}

                       </option>
                   ))}

               </select>


               <button
                   className="button button-primary button-full"

                   type="button"
                   onClick={runSelectedCommand}
               >
                   Run selected command
               </button>

           </div>


           <div className={listening ? "microphone listening" : "microphone"}>
               <button

                   type="button"
                   aria-label="Start listening"

                   onClick={startListening}
               >








                   <Mic size={50} />
               </button>

               <span>{listening ? "Listening..." : "Tap to speak"}</span>
           </div>


           <div className="voice-output">

               <div>
                   <small>Recognised speech</small>

                   <p>{transcript || "No speech recognised yet."}</p>
               </div>


               <div>
                   <small>Assistant response</small>
                   <p>{response}</p>
               </div>
           </div>


           <div className="voice-actions">
               <button

                   className="button button-outline"
                   type="button"

                   onClick={speakResponse}
               >

                   <Volume2 size={18} />
                   Speak response
               </button>


               <button
                   className="button button-outline"
                   type="button"
                   onClick={stopListening}
               >
                   <Square size={18} />
                   Stop

               </button>


               <button
                   className="button button-outline"

                   type="button"
                   onClick={resetAssistant}
               >
                   <RotateCcw size={18} />








                   Reset
               </button>

           </div>
         </section>

    );
}
