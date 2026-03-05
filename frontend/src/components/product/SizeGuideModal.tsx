import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface SizeGuideModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SizeGuideModal({ open, onOpenChange }: SizeGuideModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Size Guide</DialogTitle>
        </DialogHeader>
        <Tabs defaultValue="tops" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="tops">Tops</TabsTrigger>
            <TabsTrigger value="bottoms">Bottoms</TabsTrigger>
          </TabsList>
          <TabsContent value="tops" className="mt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Size</TableHead>
                  <TableHead>Chest (in)</TableHead>
                  <TableHead>Waist (in)</TableHead>
                  <TableHead>Length (in)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">S</TableCell>
                  <TableCell>36-38</TableCell>
                  <TableCell>30-32</TableCell>
                  <TableCell>28</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">M</TableCell>
                  <TableCell>38-40</TableCell>
                  <TableCell>32-34</TableCell>
                  <TableCell>29</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">L</TableCell>
                  <TableCell>40-42</TableCell>
                  <TableCell>34-36</TableCell>
                  <TableCell>30</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">XL</TableCell>
                  <TableCell>42-44</TableCell>
                  <TableCell>36-38</TableCell>
                  <TableCell>31</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">XXL</TableCell>
                  <TableCell>44-46</TableCell>
                  <TableCell>38-40</TableCell>
                  <TableCell>32</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="bottoms" className="mt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Size</TableHead>
                  <TableHead>Waist (in)</TableHead>
                  <TableHead>Hip (in)</TableHead>
                  <TableHead>Inseam (in)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">30</TableCell>
                  <TableCell>30</TableCell>
                  <TableCell>38</TableCell>
                  <TableCell>32</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">32</TableCell>
                  <TableCell>32</TableCell>
                  <TableCell>40</TableCell>
                  <TableCell>32</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">34</TableCell>
                  <TableCell>34</TableCell>
                  <TableCell>42</TableCell>
                  <TableCell>32</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">36</TableCell>
                  <TableCell>36</TableCell>
                  <TableCell>44</TableCell>
                  <TableCell>32</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">38</TableCell>
                  <TableCell>38</TableCell>
                  <TableCell>46</TableCell>
                  <TableCell>32</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
