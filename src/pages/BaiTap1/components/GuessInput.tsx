import { InputNumber, Button, Space } from 'antd';
import { useState } from 'react';

/**
 * Props cho component GuessInput
 * onGuess: hàm callback được gọi khi người chơi bấm nút "Đoán"
 */
interface GuessInputProps {
	onGuess: (value: number) => void;
}

const GuessInput = ({ onGuess }: GuessInputProps) => {
	// State lưu giá trị số người dùng nhập
	const [value, setValue] = useState<number | null>(null);

	return (
		<Space>
			{/* Ô nhập số, giới hạn từ 1 đến 100 */}
			<InputNumber
				min={1}
				max={100}
				value={value}
				placeholder="Nhập số (1–100)"
				// Khi người dùng thay đổi giá trị thì cập nhật state
				onChange={(val) => setValue(val)}
			/>

			{/* Nút bấm để gửi số đoán lên component cha */}
			<Button
				type="primary"
				onClick={() => {
					// Chỉ gọi onGuess khi đã nhập số
					if (value !== null) {
						onGuess(value);
					}
				}}
			>
				Đoán
			</Button>
		</Space>
	);
};

export default GuessInput;
