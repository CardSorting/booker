import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Chapter, EducationStyleId } from '../../types';
import { Loader2 } from 'lucide-react';

interface LessonRendererProps {
  data: Chapter;
  moduleTitle: string; // Used as Book Title context usually
  sectionNumber: number;
  styleId: EducationStyleId;
  isPdfExport?: boolean;
  isImageGenerating?: boolean;
}

// Custom components for Markdown
const MarkdownComponents: any = {
    p: (props: any) => <p className="mb-4 last:mb-0 leading-relaxed text-gray-800 text-justify text-[0.95em]" {...props} />,
    strong: (props: any) => <strong className="font-bold text-gray-900" {...props} />,
    em: (props: any) => <em className="italic text-gray-800" {...props} />,
    ul: (props: any) => <ul className="list-disc pl-5 mb-4 space-y-1 marker:text-gray-400 text-[0.95em]" {...props} />,
    ol: (props: any) => <ol className="list-decimal pl-5 mb-4 space-y-1 marker:text-gray-400 text-[0.95em]" {...props} />,
    li: (props: any) => <li className="pl-1" {...props} />,
    h1: (props: any) => <h3 className="font-sans font-bold text-lg mt-6 mb-3 text-gray-900" {...props} />,
    h2: (props: any) => <h4 className="font-sans font-bold text-base mt-5 mb-2 text-gray-900" {...props} />,
    h3: (props: any) => <h5 className="font-sans font-bold text-sm mt-3 mb-2 text-gray-900" {...props} />,
    blockquote: (props: any) => <blockquote className="border-l-2 border-gray-300 pl-4 italic text-gray-600 my-4 text-sm" {...props} />,
};

export const LessonRenderer: React.FC<LessonRendererProps> = ({ 
  data, 
  moduleTitle, 
  sectionNumber,
  styleId,
  isPdfExport = false,
  isImageGenerating = false
}) => {
  // Styles for 6x9 inch (15.24 x 22.86 cm) format
  const containerClass = isPdfExport 
    ? "w-full bg-white text-black p-0 mx-auto block" 
    : "w-[6in] min-h-[9in] bg-white text-black mx-auto shadow-sm border border-gray-100 relative flex flex-col";

  const paddingClass = isPdfExport ? "p-0" : "p-10";
  const titleSize = isPdfExport ? "text-2xl" : "text-3xl";

  return (
    <div className={containerClass}>
      <div className={`${paddingClass} flex-1`}>
        
        {/* Header / Meta */}
        <div className="flex justify-between items-baseline mb-6 border-b-2 border-black pb-3 break-inside-avoid">
            <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-1">Chapter {sectionNumber.toString().padStart(2, '0')}</div>
                <h1 className={`font-serif font-bold text-gray-900 leading-tight ${titleSize}`}>{data.title}</h1>
            </div>
            <div className="text-right hidden sm:block">
                 <div className="text-[9px] font-mono text-gray-400 uppercase tracking-widest max-w-[100px] truncate">{moduleTitle}</div>
            </div>
        </div>

        {/* Assertion Block */}
        <div className="bg-gray-50 border-l-4 border-gray-900 p-5 mb-8 break-inside-avoid">
            <div className="text-[9px] font-bold uppercase tracking-widest text-gray-500 mb-2">Assertion</div>
            <p className="font-serif text-base font-medium text-gray-900 mb-3">{data.assertion.claim || "No claim defined."}</p>
            <div className="text-xs text-gray-600 font-sans border-t border-gray-200 pt-2 mt-2">
                <span className="font-bold text-gray-700 uppercase text-[10px] tracking-wide mr-2">Scope:</span>
                {data.assertion.scope || "No scope defined."}
            </div>
        </div>

        {/* Visual */}
        {(data.generatedImage || isImageGenerating) && (
            <div className="mb-8 break-inside-avoid">
                <div className="w-full border border-gray-100 p-2 bg-white min-h-[180px] flex items-center justify-center bg-gray-50">
                    {data.generatedImage ? (
                        <img src={data.generatedImage} alt="Diagram" className="w-full h-auto max-h-[350px] object-contain" />
                    ) : (
                        <div className="flex flex-col items-center justify-center text-gray-400 animate-pulse py-10">
                            <Loader2 className="w-6 h-6 animate-spin mb-2 text-blue-500" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Generating Diagram...</span>
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* Narrative */}
        <div className="mb-8">
            <div className="text-[9px] font-bold uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-2">
                <span className="w-3 h-px bg-gray-300"></span> Narrative
            </div>
            {data.narrative.text ? (
                <div className="font-serif text-[1rem] leading-7 text-gray-900">
                    <ReactMarkdown components={MarkdownComponents}>{data.narrative.text}</ReactMarkdown>
                </div>
            ) : (
                <div className="text-gray-400 italic font-serif text-sm">Narrative content has not been generated yet.</div>
            )}
        </div>

        {/* Fieldnotes */}
        {data.fieldnotes.notes.length > 0 && (
            <div className="mt-10 pt-6 border-t border-gray-200 break-inside-avoid">
                 <div className="text-[9px] font-bold uppercase tracking-widest text-gray-500 mb-4">Fieldnotes (Observational)</div>
                 <div className="grid grid-cols-1 gap-4">
                    {data.fieldnotes.notes.map((note) => (
                        <div key={note.id} className="bg-white border border-gray-200 p-4 shadow-sm rounded-sm flex gap-3 break-inside-avoid">
                            <div className="shrink-0 w-6 h-6 flex items-center justify-center bg-gray-100 rounded-full font-mono text-[10px] font-bold text-gray-500">
                                {note.type === 'pattern' ? 'P' : 'F'}
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 text-xs mb-1">{note.title}</h4>
                                <p className="text-xs text-gray-600 leading-relaxed font-sans">{note.observation}</p>
                                <div className="mt-1 text-[9px] uppercase tracking-wider text-gray-400 font-bold">Confidence: {note.confidence}</div>
                            </div>
                        </div>
                    ))}
                 </div>
            </div>
        )}

      </div>
      
      {/* Footer */}
      {!isPdfExport && (
          <footer className="h-10 border-t border-gray-100 flex items-center justify-between px-10 text-gray-300 text-[9px] font-bold uppercase tracking-widest shrink-0">
            <span>Academic Producer</span>
            <span>{data.id}</span>
          </footer>
      )}
    </div>
  );
};