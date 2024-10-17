'use client';
import React, { useEffect, useState } from 'react';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import ListItemText from '@mui/material/ListItemText';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import Checkbox from '@mui/material/Checkbox';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
    PaperProps: {
        style: {
            maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
            width: 250,
        },
    },
};

interface MultiSelectBarProps {
    data: string[];
    title: string;
    setData: React.Dispatch<React.SetStateAction<string[]>>; // Updated type
}

const MultiSelectBar: React.FC<MultiSelectBarProps> = ({ data, title, setData }) => {
    const [personName, setPersonName] = useState<string[]>([]);

    const handleChange = (event: SelectChangeEvent<typeof personName>) => {
        const {
            target: { value },
        } = event;
        setPersonName(
            typeof value === 'string' ? value.split(',') : value,
        );
    };

    useEffect(() => {
        setData(personName);
    }, [personName]);

    return (
        <div className='p-2'>
            <FormControl sx={{
                width: 300,
                marginLeft: 0,
                '@media (min-width: 1024px)': { // Tablet view
                    width: 400,
                },
                '@media (max-width: 1024px)': { // Tablet view
                    width: 400,
                },
                '@media (max-width: 768px)': { // Mobile view
                    width: 300,
                },
                '@media (max-width: 480px)': { // Small mobile view
                    width: '100%',
                },
            }}>
                <InputLabel id="demo-multiple-checkbox-label" className='font-semibold text-black'>{title}</InputLabel>
                <Select
                    labelId="demo-multiple-checkbox-label"
                    id="demo-multiple-checkbox"
                    multiple
                    value={personName}
                    onChange={handleChange}
                    input={<OutlinedInput label={title} />}
                    renderValue={(selected) => selected.join(', ')}
                    MenuProps={MenuProps}
                >
                    {data.map((name) => (
                        <MenuItem key={name} value={name}>
                            <Checkbox checked={personName.indexOf(name) > -1} />
                            <ListItemText primary={name} />
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </div>
    );
};

export default MultiSelectBar;
