import { Course } from '../types';
import { Award, Download, X } from 'lucide-react';

interface CertificateProps {
  course: Course;
  onClose: () => void;
}

export const Certificate = ({ course, onClose }: CertificateProps) => {
  const completedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleDownload = () => {
    const certificateElement = document.getElementById('certificate-content');
    if (!certificateElement) return;

    import('html2canvas').then((html2canvas) => {
      html2canvas.default(certificateElement, {
        scale: 2,
        backgroundColor: '#ffffff',
      }).then((canvas) => {
        const link = document.createElement('a');
        link.download = `${course.title.replace(/\s+/g, '_')}_Certificate.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    });
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Certificate of Completion</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        <div className="p-8">
          <div
            id="certificate-content"
            className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 border-8 border-double border-blue-600 rounded-xl p-12 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-32 h-32 bg-blue-200 rounded-full opacity-20 -translate-x-16 -translate-y-16"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-indigo-200 rounded-full opacity-20 translate-x-20 translate-y-20"></div>

            <div className="relative z-10">
              <div className="text-center mb-8">
                <div className="inline-block p-4 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full mb-4">
                  <Award size={48} className="text-white" />
                </div>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                  Certificate of Completion
                </h1>
                <div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto"></div>
              </div>

              <div className="text-center mb-8">
                <p className="text-gray-600 text-lg mb-6">This is to certify that</p>
                <div className="mb-6">
                  <p className="text-3xl font-bold text-gray-800 mb-2">Student Name</p>
                  <div className="w-64 h-0.5 bg-gray-300 mx-auto"></div>
                </div>
                <p className="text-gray-600 text-lg mb-4">has successfully completed</p>
                <h2 className="text-2xl font-bold text-blue-600 mb-2">{course.title}</h2>
                <p className="text-gray-600">
                  A {course.level} level course in {course.category}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-8 mb-8 text-center">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Instructor</p>
                  <p className="font-semibold text-gray-800">{course.instructor}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Completion Date</p>
                  <p className="font-semibold text-gray-800">{completedDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Course Level</p>
                  <p className="font-semibold text-gray-800">{course.level}</p>
                </div>
              </div>

              <div className="flex justify-center items-center gap-4 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <div className="w-32 h-0.5 bg-gray-300 mb-2"></div>
                  <p className="text-sm text-gray-600">{course.instructor}</p>
                  <p className="text-xs text-gray-500">Course Instructor</p>
                </div>
                <div className="text-6xl text-gray-300">•</div>
                <div className="text-center">
                  <div className="w-32 h-0.5 bg-gray-300 mb-2"></div>
                  <p className="text-sm text-gray-600">E-Learning Platform</p>
                  <p className="text-xs text-gray-500">Certification Authority</p>
                </div>
              </div>

              <div className="text-center mt-8 text-xs text-gray-400">
                Certificate ID: {course.id}-{Date.now().toString(36).toUpperCase()}
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-4 justify-center">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 hover:shadow-lg"
            >
              <Download size={20} />
              Download Certificate
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Close
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-4">
            Share your achievement on social media and showcase your new skills!
          </p>
        </div>
      </div>
    </div>
  );
};
