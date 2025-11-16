'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, AlertTriangle, Lightbulb } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { AIAssistant } from '../shared/ai-assistant';

const BITS_LENGTH = 8;

export function ErrorDetectionVisualizer() {
  const [dataBits, setDataBits] = useState('10110010');
  const [parityType, setParityType] = useState<'even' | 'odd'>('even');
  const [sentBits, setSentBits] = useState<string[] | null>(null);
  const [receivedBits, setReceivedBits] = useState<string[] | null>(null);
  const [errorIndex, setErrorIndex] = useState<number | null>(null);
  const [checkResult, setCheckResult] = useState<'ok' | 'error' | null>(null);
  const [inputError, setInputError] = useState<string | null>(null);

  const validateAndSetDataBits = (value: string) => {
    const sanitized = value.replace(/[^01]/g, '');
    if (sanitized.length > BITS_LENGTH) {
      setInputError(`Please enter up to ${BITS_LENGTH} bits.`);
      setDataBits(sanitized.substring(0, BITS_LENGTH));
    } else {
      setInputError(null);
      setDataBits(sanitized);
    }
  };

  const calculateParity = (bits: string, type: 'even' | 'odd'): string => {
    const oneCount = (bits.match(/1/g) || []).length;
    if (type === 'even') {
      return oneCount % 2 === 0 ? '0' : '1';
    } else {
      return oneCount % 2 === 0 ? '1' : '0';
    }
  };

  const handleSendData = () => {
    if (dataBits.length === 0) {
      setInputError('Data cannot be empty.');
      return;
    }
    const parityBit = calculateParity(dataBits, parityType);
    const bitsToSend = [...dataBits.split(''), parityBit];
    setSentBits(bitsToSend);
    setReceivedBits(bitsToSend);
    setErrorIndex(null);
    setCheckResult(null);
  };

  const flipBit = (index: number) => {
    if (receivedBits) {
      const newBits = [...receivedBits];
      newBits[index] = newBits[index] === '0' ? '1' : '0';
      setReceivedBits(newBits);
      setErrorIndex(index);
      setCheckResult(null); // Reset check result when bits are flipped
    }
  };

  const handleCheckData = () => {
    if (receivedBits) {
      const receivedData = receivedBits.slice(0, -1).join('');
      const receivedParity = receivedBits[receivedBits.length - 1];
      const calculatedParity = calculateParity(receivedData, parityType);
      
      if (receivedParity === calculatedParity) {
        setCheckResult('ok');
      } else {
        setCheckResult('error');
      }
    }
  };

  const getTopic = () => {
    const base = 'Parity Check Error Detection';
    if(checkResult === 'error') return `${base} - Error Detected`;
    if(checkResult === 'ok') return `${base} - No Error`;
    if(errorIndex !== null) return `${base} - Bit Flipped`;
    if(sentBits) return `${base} - Data Sent`;
    return base;
  }
  
  const simulationData = `Data: ${dataBits}, Parity: ${parityType}, Sent: ${sentBits?.join('')}, Received: ${receivedBits?.join('')}, Error at: ${errorIndex}`;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Parity Check Simulation</CardTitle>
        <CardDescription>
          Visualize how a parity bit is used to detect single-bit errors in data transmission.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Step 1: Input Data */}
        <div className="space-y-2">
          <Label htmlFor="data-input">1. Enter Data Bits (up to {BITS_LENGTH})</Label>
          <div className="flex gap-2">
            <Input
              id="data-input"
              value={dataBits}
              onChange={(e) => validateAndSetDataBits(e.target.value)}
              maxLength={BITS_LENGTH}
              className="font-code text-lg tracking-widest"
              placeholder="e.g., 1011001"
            />
            <Select value={parityType} onValueChange={(v: 'even' | 'odd') => setParityType(v)}>
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Parity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="even">Even</SelectItem>
                <SelectItem value="odd">Odd</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleSendData}>Send</Button>
          </div>
          {inputError && <p className="text-sm text-destructive">{inputError}</p>}
        </div>

        {/* Step 2: Transmission */}
        {sentBits && (
          <div className="space-y-2">
            <Label>2. Data Sent (with Parity Bit)</Label>
            <div className="flex gap-1 p-3 bg-muted rounded-lg justify-center font-code text-xl">
              {sentBits.map((bit, index) => (
                <span
                  key={index}
                  className={cn(
                    "p-2 rounded-md",
                    index === sentBits.length - 1 ? "bg-primary/20 text-primary font-bold" : "bg-background"
                  )}
                >
                  {bit}
                </span>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
                The data is sent across the network. The last bit is the <strong>{parityType} parity bit</strong>.
            </p>
          </div>
        )}
        
        {/* Step 3: Reception & Error Simulation */}
        {receivedBits && (
           <div className="space-y-2">
            <Label>3. Data Received (Click a bit to introduce an error)</Label>
             <div className="flex gap-1 p-3 bg-muted rounded-lg justify-center font-code text-xl">
                {receivedBits.map((bit, index) => (
                    <button
                        key={index}
                        onClick={() => flipBit(index)}
                        className={cn(
                            "p-2 rounded-md transition-colors",
                            index === receivedBits.length - 1 ? "bg-primary/20 text-primary font-bold" : "bg-background",
                            index === errorIndex && "bg-destructive/20 text-destructive ring-2 ring-destructive animate-pulse",
                            "hover:bg-accent"
                        )}
                        title={`Flip bit ${index+1}`}
                    >
                    {bit}
                    </button>
              ))}
            </div>
            <div className="flex justify-center">
                 <Button onClick={handleCheckData} className="mt-2">Check for Errors</Button>
            </div>
           </div>
        )}

        {/* Step 4: Verification Result */}
        {checkResult && (
             <div className="space-y-2">
             <Label>4. Verification Result</Label>
             <Alert variant={checkResult === 'ok' ? 'default' : 'destructive'}>
                {checkResult === 'ok' ? <CheckCircle className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
                <AlertTitle>
                    {checkResult === 'ok' ? 'Success: No error detected!' : 'Failure: Error detected!'}
                </AlertTitle>
                <AlertDescription>
                    {checkResult === 'ok' 
                    ? 'The calculated parity of the received data matches the received parity bit. The data is considered error-free.'
                    : 'The calculated parity of the received data does NOT match the received parity bit. This indicates a transmission error has occurred.'
                    }
                    <div className="flex items-center gap-2 mt-2">
                       <AIAssistant 
                          activityType="simulation" 
                          topic={getTopic()}
                          simulationData={simulationData}
                          performanceMetrics={`Finished parity check simulation with result: ${checkResult}`}
                        />
                    </div>
                </AlertDescription>
            </Alert>
           </div>
        )}
      </CardContent>
    </Card>
  );
}
