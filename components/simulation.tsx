"use client"
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { cn } from "@/lib/utils";
import { useState } from "react";

function Simulation(){

    // const [challengeTypeValue, setChallengeTypeValue] = useState('one');
    // const [drawdownTypeValue, setDrawdownTypeValue] = useState('initial');

    const [formData, setFormData] = useState({
        winrate: 50,
        riskreward: 2,
        challengeType: 'one',
        challengeFee: 100,
        profitTargetOne: 6,
        profitTargetTwo: 6,
        drawdownOne: 4,
        drawDownTwo: 4,
        drawDownType: 'initial',
        accountSize: 100000,
        profitSplit: 90,
    });

    
    const handleInputChange = (field: string, value: unknown) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        calculateSimulation();
    }

    const calculateSimulation = () => {
        const {
            winrate,
            riskreward,
            challengeType,
            challengeFee,
            profitTargetOne,
            profitTargetTwo,
            drawdownOne,
            drawDownTwo,
            accountSize,
            profitSplit
        } = formData;

        const winProbability = winrate / 100;
        const lossProbability = 1 - winProbability;
        const expectedValuePerTrade = (winProbability*riskreward) - (lossProbability*1);

        const phase1ProfitTarget = accountSize * (profitTargetOne/100);
        const phase2ProfitTarget = challengeType === 'two' ? accountSize*(profitTargetTwo/100) : 0;
        
        const phase1DrawDown = accountSize * (drawdownOne/100);
    }

    return (
        <Card className="w-full max-w-sm m-5">
            <CardHeader>
                <CardTitle className="flex justify-center">
                    Simulation
                </CardTitle>
            </CardHeader>


            <CardContent>
                <form onSubmit={handleSubmit}>
                    {/* Strategy Settings */}
                    <div className="flex flex-col m-5">
                        <div className="mb-5"> 
                            Strategy Settings
                        </div>
                        <div className="flex flex-row gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="winrate">Winrate (%)</Label>
                                <Input 
                                    id="winrate" 
                                    type="number" 
                                    onChange={(e) => handleInputChange('winrate', parseFloat(e.target.value))}
                                    defaultValue={formData.winrate}
                                    required
                                    ></Input>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="winrate">Risk Reward Ration (1:X)</Label>
                                <Input 
                                    id="risk-reward" 
                                    type="number" 
                                    onChange={(e) => handleInputChange('riskreward', parseFloat(e.target.value))}
                                    defaultValue={formData.riskreward}
                                    required></Input>
                            </div>
                        </div>
                    </div>

                    {/* Challenge Settings */}
                    <div className="flex-col">
                        <div className="m-5"> 
                            Challenge Settings
                        </div>
                        <div className="flex flex-row gap-6 m-5">
                            <div className="grid gap-2">
                                <Label htmlFor="challenge-type">Challenge Type</Label>
                                <RadioGroup className="flex flex-row" 
                                        value={formData.challengeType} 
                                        onValueChange={(e) => handleInputChange('challengeType', String(e))}
                                    >
                                    <div className="flex items-center gap-3">
                                        <RadioGroupItem value="one" id="r1" className="sr-only"/>
                                        <Label 
                                            htmlFor="r1"
                                            className={cn(
                                                "cursor-pointer rounded-md border px-4 py-2 text-sm",
                                                formData.challengeType === 'one' && "bg-primary text-primary-foreground"
                                            )}
                                        >Single Phase</Label>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <RadioGroupItem value="two" id="r2" className="sr-only"/>
                                        <Label 
                                            htmlFor="r2"
                                            className={cn(
                                                "cursor-pointer rounded-md border px-4 py-2 text-sm",
                                                formData.challengeType === 'two' && "bg-primary text-primary-foreground"
                                            )}
                                        >Two Phase</Label>
                                    </div>

                                </RadioGroup>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="fee">Challenge Fee ($)</Label>
                                <Input 
                                    id="fee" 
                                    type="number" 
                                    onChange={(e) => handleInputChange('challengeFee', parseFloat(e.target.value))}
                                    defaultValue={formData.challengeFee}
                                    required></Input>
                            </div>
                        </div>
                        <div className="flex flex-col gap-6 m-5">
                            <div className = "flex flex-row gap-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="profit-target-one">{ formData.challengeType === 'one' ? "Profit Target (%)" : "Profit Target - Phase 1 (%)"}</Label>
                                    <Input 
                                        id="profit-target-one" 
                                        type="number" 
                                        onChange={(e) => handleInputChange('profitTargetOne', parseFloat(e.target.value))}
                                        defaultValue={formData.profitTargetOne}
                                        required>
                                    </Input>
                                </div>
                                <div className={cn(
                                    "grid gap-2",
                                    formData.challengeType === 'one' && "hidden"
                                )}>
                                    <Label htmlFor="profit-target-two">Profit Target - Phase 2 (%)</Label>
                                    <Input 
                                        id="profit-target-two" 
                                        type="number" 
                                        onChange={(e) => handleInputChange('profitTargetTwo', parseFloat(e.target.value))}
                                        defaultValue={formData.profitTargetTwo}
                                        required>
                                    </Input>
                                </div>
                            </div>
                            <div className="flex flex-row gap-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="drawdown-one"> { formData.challengeType === 'one' ? "Max Drawdown (%)":"Max Drawdown - Phase 1(%)"}</Label>
                                    <Input 
                                        id="drawdown-one" 
                                        type="number" 
                                        onChange={(e) => handleInputChange('drawDownOne', parseFloat(e.target.value))}
                                        defaultValue={formData.drawdownOne}
                                        required></Input>
                                </div>
                                <div className={cn(
                                    "grid gap-2",
                                    formData.challengeType === 'one' && "hidden"
                                )}>
                                    <Label htmlFor="drawdown-two">Max Drawdown - Phase 2(%)</Label>
                                    <Input 
                                        id="drawdown-two" 
                                        type="number" 
                                        onChange={(e) => handleInputChange('drawDownTwo', parseFloat(e.target.value))}
                                        defaultValue={formData.drawDownTwo}
                                        required></Input>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-row gap-6 m-5">
                            <div className="grid gap-6">
                                <Label htmlFor="drawdown-type">Drawdown Type</Label>
                                <RadioGroup className="flex flex-row" 
                                    value={formData.drawDownType} 
                                    onValueChange={(e) => handleInputChange('drawDownType', String(e))}
                                >

                                        <div className="flex items-center gap-3">
                                            <RadioGroupItem value="initial" id="radio-initial" className="sr-only"/>
                                            <Label 
                                                htmlFor="radio-initial"
                                                className={cn(
                                                    "cursor-pointer rounded-md border px-4 py-2 text-sm",
                                                    formData.drawDownType === 'initial' && "bg-primary text-primary-foreground"
                                                )}
                                            >Initial</Label>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <RadioGroupItem value="trailing" id="radio-trailing" className="sr-only"/>
                                            <Label 
                                                htmlFor="radio-trailing"
                                                className={cn(
                                                    "cursor-pointer rounded-md border px-4 py-2 text-sm",
                                                    formData.drawDownType === 'trailing' && "bg-primary text-primary-foreground"
                                                )}
                                            >Trailing</Label>
                                        </div>
                                    </RadioGroup>
                                <Label
                                    className="text-[10px] text-00"
                                >
                                    {formData.drawDownType==='initial' ? "From starting balance" : "From peak balanced reached"}
                                </Label>

                            </div>
                        </div>

                    </div>

                    <div className="flex flex-col gap-6 ml-5">
                        <div className="mb-5">
                            Funded Account
                        </div>
                        <div className="flex flex-row gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="size">Account Size ($)</Label>
                                <Input id="size" type="number" defaultValue="100000" required></Input>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="profit-split">Profit Split (%)</Label>
                                <Input id="profit-split" type="number" defaultValue="90" required></Input>
                            </div>
                        </div>
                    </div>
                </form>
            </CardContent>

            <CardFooter className="flex justify-center">
                    <Button className="w-full m-5" type="submit">
                        Run Simulation
                    </Button>

            </CardFooter>


        </Card>
    )
};

export { Simulation };