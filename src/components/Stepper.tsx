import React from 'react';

interface Step {
  title: string;
  content: React.ReactNode;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepChange: (step: number) => void;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep, onStepChange }) => {
  return (
    <div className="flex flex-col">
      <div className="flex space-x-4">
        {steps.map((step, index) => (
          <button
            key={index}
            className={`px-4 py-2 ${currentStep === index ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}
            onClick={() => onStepChange(index)}
            aria-current={currentStep === index ? 'step' : undefined}
          >
            {step.title}
          </button>
        ))}
      </div>
      <div className="mt-4">
        {steps[currentStep].content}
      </div>
    </div>
  );
};

export default Stepper;
